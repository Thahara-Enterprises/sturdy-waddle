import { NextResponse } from 'next/server';
import { google } from 'googleapis';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const sheets = google.sheets('v4');

function escapeHtml(value = '') {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

async function sendTelegramNotification(htmlText) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
        return { sent: false, skipped: true };
    }

    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chatId,
            text: htmlText,
            parse_mode: 'HTML',
        }),
    });

    if (!tgRes.ok) {
        const errBody = await tgRes.text();
        throw new Error(`Telegram API error: ${errBody}`);
    }

    return { sent: true, skipped: false };
}

async function sendSubscriptionEmails({
    refNo,
    dateTime,
    planType,
    duration,
    mealSlot,
    companyName,
    parsedMealCount,
    startDate,
    name,
    phone,
    email,
    location,
    selectedMealSummary,
    Timestamp,
}) {
    const gmailUser = process.env.GMAIL_USER || 'jsafroze@gmail.com';
    const gmailPass = process.env.GMAIL_APP_PASSWORD || process.env.PASS;

    if (!gmailUser || !gmailPass) {
        return { sent: false, skipped: true };
    }

    const transporter = nodemailer.createTransport({
        service: 'Gmail',
        auth: {
            user: gmailUser,
            pass: gmailPass,
        },
    });

    const summaryLines = [
        `Ref No: ${refNo}`,
        `Submitted At: ${dateTime}`,
        `Plan Type: ${planType}`,
        `Duration: ${duration}`,
        `Meal Slot: ${mealSlot}`,
        companyName ? `Company Name: ${companyName}` : null,
        `Meals Count: ${parsedMealCount}`,
        `Start Date: ${startDate || 'Not specified'}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Location: ${location}`,
        selectedMealSummary ? `Selected Menu Summary: ${selectedMealSummary}` : null,
        `Timestamp: ${Timestamp}`,
    ]
        .filter(Boolean)
        .join('\n');

    await transporter.sendMail({
        from: gmailUser,
        to: process.env.KITCHEN_NOTIFY_EMAIL || gmailUser,
        subject: `New Meal Subscription #${refNo} - ${planType}`,
        text: summaryLines,
    });

    await transporter.sendMail({
        from: gmailUser,
        to: email,
        subject: `Assafa Delicacy | Meal Subscription Request #${refNo}`,
        text: `Hello ${name},\n\nWe have received your meal subscription request (Ticket: ${Date.now()}).\n\n${summaryLines}\n\nFor assistance, call 9600052742.`,
    });

    return { sent: true, skipped: false };
}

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
        planType = '',
        duration = '',
        mealSlot = 'Lunch & Dinner (Both)',
        companyName = '',
        mealCount = 1,
        startDate = '',
        name = '',
        phone = '',
        email = '',
        location = '',
        selectedMealSummary = '',
        Timestamp = new Date().toISOString(),
    } = body || {};

    const sheetRange =
        process.env.MEAL_SUBSCRIPTION_SHEET_RANGE || 'subscription';

    try {
        if (!name || !email || !phone || !location) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Name, email, phone, and delivery location are required.',
                },
                { status: 400 }
            );
        }

        const parsedMealCount = Math.max(1, Number(mealCount) || 1);
        const isCorporate = String(planType).toLowerCase().includes('corporate');

        if (isCorporate && parsedMealCount < 20) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        'Corporate meal orders require a minimum of 20 meals per daily order.',
                },
                { status: 400 }
            );
        }

        const jwt = new google.auth.JWT({
            email: process.env.DAILY_MEAL_CLIENT_EMAIL,
            key: (process.env.DAILY_MEAL_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const readData = await sheets.spreadsheets.values.get({
            auth: jwt,
            spreadsheetId: process.env.DAILY_MEAL_DATABASE_ID,
            range: sheetRange,
        });

        const existingRows = readData.data.values || [];
        const today = new Date();
        const yearShort = today.getFullYear().toString().substring(2);
        const refNo = `${yearShort}000${existingRows.length + 1}`;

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
                        dateTime,
                        planType,
                        duration,
                        mealSlot,
                        companyName,
                        parsedMealCount,
                        startDate,
                        name,
                        phone,
                        email,
                        location,
                        selectedMealSummary,
                        Timestamp,
                    ],
                ],
            },
        });

        let telegramStatus = { sent: false, skipped: true };
        try {
            const telegramHtml = [
                `<b>🍽️ New Meal Subscription (#${escapeHtml(refNo)})</b>`,
                `<b>Plan:</b> ${escapeHtml(planType)}`,
                `<b>Billing / Duration:</b> ${escapeHtml(duration)}`,
                `<b>Meal Slot:</b> ${escapeHtml(mealSlot)}`,
                companyName ? `<b>Company:</b> ${escapeHtml(companyName)}` : null,
                `<b>Meals / Day:</b> ${parsedMealCount}`,
                `<b>Start Date:</b> ${escapeHtml(startDate || 'Not specified')}`,
                `<b>Name:</b> ${escapeHtml(name)}`,
                `<b>Phone:</b> ${escapeHtml(phone)}`,
                `<b>Email:</b> ${escapeHtml(email)}`,
                `<b>Location:</b> ${escapeHtml(location)}`,
                selectedMealSummary
                    ? `<b>Menu Context:</b> ${escapeHtml(selectedMealSummary)}`
                    : null,
            ]
                .filter(Boolean)
                .join('\n');

            telegramStatus = await sendTelegramNotification(telegramHtml);
        } catch (tgError) {
            console.error('[meal-subscription] Telegram notification failed:', tgError);
            telegramStatus = {
                sent: false,
                skipped: false,
                error: tgError?.message || 'Telegram error',
            };
        }

        let emailStatus = { sent: false, skipped: true };
        try {
            emailStatus = await sendSubscriptionEmails({
                refNo,
                dateTime,
                planType,
                duration,
                mealSlot,
                companyName,
                parsedMealCount,
                startDate,
                name,
                phone,
                email,
                location,
                selectedMealSummary,
                Timestamp,
            });
        } catch (emailError) {
            console.error('[meal-subscription] Email notification failed:', emailError);
            emailStatus = {
                sent: false,
                skipped: false,
                error: emailError?.message || 'Email error',
            };
        }

        return NextResponse.json(
            {
                success: true,
                refNo,
                sheetsSaved: true,
                telegramStatus,
                emailStatus,
                message: 'Saved to Google Sheets.',
            },
            { status: 201 }
        );
    } catch (error) {
        console.error('[meal-subscription] Error:', {
            message: error?.message,
            code: error?.code,
            status: error?.status,
            responseData: error?.response?.data,
        });

        return NextResponse.json(
            {
                success: false,
                message: error?.message || 'Failed to process meal subscription.',
            },
            { status: 500 }
        );
    }
}