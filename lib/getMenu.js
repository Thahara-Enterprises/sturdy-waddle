import { google } from 'googleapis';

const sheets = google.sheets('v4');

export async function getMenu() {
    const clientEmail = process.env.DAILY_MEAL_CLIENT_EMAIL;
    const privateKey = process.env.DAILY_MEAL_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const spreadsheetId = process.env.DAILY_MEAL_DATABASE_ID;

    if (!clientEmail || !privateKey || !spreadsheetId) {
        throw new Error(
            'Missing DAILY_MEAL_CLIENT_EMAIL, DAILY_MEAL_PRIVATE_KEY or DAILY_MEAL_DATABASE_ID'
        );
    }

    const jwt = new google.auth.JWT({
        email: clientEmail,
        key: privateKey,
        scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const readData = await sheets.spreadsheets.values.get({
        auth: jwt,
        spreadsheetId,
        range: 'Sheet1!A2:H2',
    });

    const row = readData.data.values[0];
    return {
        date: row[0],
        lunch: row[1],
        lunchPrice: row[2],
        dinner: row[3],
        dinnerPrice: row[4],
    };
}