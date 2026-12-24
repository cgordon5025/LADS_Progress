const express = require("express");
const router = express.Router();

const crypto = require("crypto");
const { google } = require("googleapis");

const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
);

const SCOPES = [
    "https://www.googleapis.com/auth/drive.appdata"
];

// Start Google Drive authorization
router.get("/google", (req, res) => {
    const state = crypto.randomBytes(32).toString("hex");

    req.session.oauthState = state;

    const authUrl = oauth2Client.generateAuthUrl({
        access_type: "offline",
        scope: SCOPES,
        state
    });

    res.redirect(authUrl);
});

// Google Drive callback
router.get("/google/callback", async (req, res) => {
    try {
        if (
            !req.query.state ||
            req.query.state !== req.session.oauthState
        ) {
            return res.status(403).send("Invalid OAuth state");
        }

        delete req.session.oauthState;

        const { tokens } = await oauth2Client.getToken(req.query.code);

        req.session.googleTokens = tokens;

        res.send("Google Drive connected successfully!");
    } catch (error) {
        console.error(error);
        res.status(500).send("Google authorization failed");
    }
});

module.exports = router;