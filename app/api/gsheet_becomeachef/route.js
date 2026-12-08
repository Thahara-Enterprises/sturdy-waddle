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
        Timestamp = new Date().toISOString(),
        name = '',
        email = '',
        message = '',
        phone = '',
        menusICook = '',
        dailyorbulk = '',
        location = '',
    } = body || {};

    try {
        const scopes = ['https://www.googleapis.com/auth/spreadsheets'];
        const jwt = new google.auth.JWT({
            email: process.env.DAILY_MEAL_CLIENT_EMAIL,
            key: (process.env.DAILY_MEAL_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
            scopes,
        });

        // Explicitly request/verify the signed JWT token before calling Sheets API
        await jwt.authorize();

        const sheetRange =
            process.env.BECOME_A_CHEF_SHEET_RANGE || 'becomeachef';

        const readData = await sheets.spreadsheets.values.get({
            auth: jwt,
            spreadsheetId: process.env.DAILY_MEAL_DATABASE_ID,
            range: sheetRange,
        });

        const existingRows = readData.data.values || [];
        const today = new Date();
        const thisYear = today.getFullYear();
        const refNo = `${thisYear.toString().substring(2)}000${existingRows.length + 1}`;

        const date = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
        const time = `${today.getHours()}:${today.getMinutes()}:${today.getSeconds()}`;
        const dateTime = `${date} ${time}`;

        const appendResponse = await sheets.spreadsheets.values.append({
            spreadsheetId: process.env.DAILY_MEAL_DATABASE_ID,
            range: sheetRange,
            valueInputOption: 'USER_ENTERED',
            auth: jwt,
            requestBody: {
                values: [
                    [
                        refNo,
                        name,
                        email,
                        phone,
                        location,
                        dailyorbulk,
                        message,
                        menusICook,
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

                const mailOptions = {
                    from: gmailUser,
                    to: process.env.KITCHEN_NOTIFY_EMAIL || gmailUser,
                    subject: 'New Chef Info Added',
                    text: `Ticket: ${dateTime},${name},${email},${phone},${location},${dailyorbulk},${message},${menusICook}`,
                };

                const mailOpt = {
                    from: gmailUser,
                    to: email,
                    subject: 'Assafa Delicacy | Your Order is Under Review',
                    text: `Ticket: ${Date.now()}${Timestamp},${name},${email},${phone},${location},${dailyorbulk},${message},${menusICook}`,
                };

                await transporter.sendMail(mailOptions);
                if (email) {
                    await transporter.sendMail(mailOpt);
                }
            } catch (mailError) {
                console.error('[gsheet_becomeachef] Email error:', mailError);
            }
        }

        return NextResponse.json(
            {
                success: true,
                refNo,
                data: appendResponse.data,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error('[gsheet_becomeachef] Error:', {
            message: error?.message,
            code: error?.code,
            status: error?.status,
            responseData: error?.response?.data,
        });

        return NextResponse.json(
            {
                success: false,
                message: error?.message || 'Failed to save chef application.',
            },
            { status: 500 }
        );
    }
}