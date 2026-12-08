import { NextResponse } from 'next/server';
import { google } from 'googleapis';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const sheets = google.sheets('v4');

export async function GET() {
    return NextResponse.json(
        { success: false, message: 'Method not allowed' },
        { status: 405 }
    );
}

export async function POST(request) {
    let body = {};
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { success: false, message: 'Invalid JSON request body.' },
            { status: 400 }
        );
    }

    const {
        name = '',
        companyName = '',
        phone = '',
        email = '',
        locationOfEvent = '',
        location = '',
        noOfGuest,
        mealCount,
        dateOfEvent = '',
        startDate = '',
        planType = 'Corporate Office Meal Plan (₹ 150 /-)',
        planPrice = '',
        duration = 'Corporate Batch',
        mealSlot = 'Lunch & Dinner (Both)',
        notes = '',
        selectedMealSummary = '',
        Timestamp = new Date().toISOString(),
    } = body || {};

    const resolvedLocation = String(locationOfEvent || location || '').trim();
    const resolvedStartDate = String(dateOfEvent || startDate || '').trim();
    const rawCount = noOfGuest !== undefined && noOfGuest !== '' ? noOfGuest : mealCount;
    const parsedGuests = Math.max(1, Number(rawCount) || 20);
    const resolvedContactName =
        companyName && companyName !== name ? `${name} (${companyName})` : name;
    const isCorporatePlan = String(planType).toLowerCase().includes('corporate');

    try {
        if (!name || !email || !phone || !resolvedLocation) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Name, email, phone, and location are required.',
                },
                { status: 400 }
            );
        }

        if (isCorporatePlan && parsedGuests < 20) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        'Corporate Office Meal Plan requires a minimum of 20 meals per daily order.',
                },
                { status: 400 }
            );
        }

        const jwt = new google.auth.JWT({
            email: process.env.DAILY_MEAL_CLIENT_EMAIL,
            key: (process.env.DAILY_MEAL_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheetRange =
            process.env.CORPORATE_MEAL_SHEET_RANGE || 'bulkorder';

        const readData = await sheets.spreadsheets.values.get({
            auth: jwt,
            spreadsheetId: process.env.DAILY_MEAL_DATABASE_ID,
            range: sheetRange,
        });

        const existingRows = readData.data.values || [];
        const today = new Date();
        const yearShort = today.getFullYear().toString().substring(2);
        const refNo = `BULK${yearShort}000${existingRows.length + 1}`;

        const dateStr = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
        const timeStr = `${today.getHours()}:${today.getMinutes()}:${today.getSeconds()}`;
        const dateTime = `${dateStr} ${timeStr}`;

        await sheets.spreadsheets.values.append({
            spreadsheetId: process.env.DAILY_MEAL_DATABASE_ID,
            range: sheetRange,
            valueInputOption: 'USER_ENTERED',
            auth: jwt,
            requestBody: {
                values: [
                    [
                        refNo,
                        resolvedContactName,
                        email,
                        phone,
                        parsedGuests,
                        resolvedStartDate,
                        resolvedLocation,
                        planType,
                        duration,
                        mealSlot,
                        notes,
                        dateTime,
                        Timestamp,
                    ],
                ],
            },
        });

        const gmailUser = process.env.GMAIL_USER || 'jsafroze@gmail.com';
        const gmailPass = process.env.PASS || process.env.GMAIL_APP_PASSWORD;

        if (gmailUser && gmailPass) {
            try {
                const transporter = nodemailer.createTransport({
                    service: 'Gmail',
                    auth: {
                        user: gmailUser,
                        pass: gmailPass,
                    },
                });

                const detailLines = [
                    `Ref No: ${refNo}`,
                    `Plan: ${planType}${planPrice ? ` (${planPrice})` : ''}`,
                    `Duration: ${duration}`,
                    `Meal Slot: ${mealSlot}`,
                    `Name / Company: ${resolvedContactName}`,
                    companyName ? `Company: ${companyName}` : null,
                    `Email: ${email}`,
                    `Phone: ${phone}`,
                    `Meals / Guests: ${parsedGuests}`,
                    `Start / Event Date: ${resolvedStartDate || 'Not specified'}`,
                    `Location: ${resolvedLocation}`,
                    notes ? `Preferences / Notes: ${notes}` : null,
                    selectedMealSummary ? `Menu Summary: ${selectedMealSummary}` : null,
                ]
                    .filter(Boolean)
                    .join('\n');

                const kitchenText = `Ticket: ${dateTime}\n${detailLines}`;
                const customerText = `Ticket: ${Date.now()} (${Timestamp})\n${detailLines}`;

                await transporter.sendMail({
                    from: gmailUser,
                    to: process.env.KITCHEN_NOTIFY_EMAIL || gmailUser,
                    subject: `New Corporate / Bulk Meal Order #${refNo}`,
                    text: kitchenText,
                });

                await transporter.sendMail({
                    from: gmailUser,
                    to: email,
                    subject: `Assafa Delicacy | Your Order #${refNo} is Under Review`,
                    text: customerText,
                });
            } catch (mailError) {
                console.error('[gsheet_bulk] Email error:', mailError);
            }
        }

        return NextResponse.json(
            {
                success: true,
                refNo,
                sheet: sheetRange,
                message: `Saved to ${sheetRange} sheet.`,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error('[gsheet_bulk] Error:', {
            message: error?.message,
            code: error?.code,
            status: error?.status,
            responseData: error?.response?.data,
        });

        return NextResponse.json(
            {
                success: false,
                message: error?.message || 'Failed to process bulk meal request.',
            },
            { status: 500 }
        );
    }
}