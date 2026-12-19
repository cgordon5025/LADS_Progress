
const { google } = require("googleapis");

/**
 * Creates an authenticated Google Drive client.
 */
function getDriveClient(tokens) {
    const oauth2Client = new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        process.env.GOOGLE_REDIRECT_URI
    );

    oauth2Client.setCredentials(tokens);

    return google.drive({
        version: "v3",
        auth: oauth2Client
    });
}

/**
 * Uploads JSON data to Google Drive's appDataFolder.
 */
async function saveBackup(tokens, data) {
    const drive = getDriveClient(tokens);

    const response = await drive.files.create({
        requestBody: {
            name: "lads-planner-backup.json",
            mimeType: "application/json",
            parents: ["appDataFolder"]
        },
        media: {
            mimeType: "application/json",
            body: JSON.stringify(data, null, 2)
        },
        fields: "id, name"
    });

    return response.data;
}

/**
 * Downloads a JSON backup from Google Drive.
 */
async function loadBackup(tokens, fileId) {
    const drive = getDriveClient(tokens);

    const response = await drive.files.get({
        fileId,
        alt: "media"
    });

    return response.data;
}

module.exports = {
    getDriveClient,
    saveBackup,
    loadBackup
};
