require("dotenv").config();
require("./models")
const express = require('express');
const session = require("express-session");
const cors = require("cors");
const { google } = require("googleapis");
const crypto = require("crypto");
const { saveBackup, loadBackup } = require("./services/googleDrive");

const routes = require("./routes")
const sequelize = require("./config/connection");

sequelize.authenticate()
    .then(async () => {
        console.log(await sequelize.getDatabaseName());
        console.log("PostgreSQL connection established successfully.");
    })
    .catch((error) => {
        console.error("Unable to connect to PostgreSQL:", error);
    });
const PORT = process.env.PORT || 5001;
const app = express();
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}))

app.use(session({
    secret: process.env.SESSION_SECRET || "local-development-secret",
    resave: false,
    saveUninitialized: false
}));

const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
);
console.log("Client ID loaded:", !!process.env.GOOGLE_CLIENT_ID);
const SCOPES = [
    "https://www.googleapis.com/auth/drive.appdata"
];

// Start Google authorization
app.get("/auth/google", (req, res) => {
    const state = crypto.randomBytes(32).toString("hex");

    req.session.oauthState = state;

    const authUrl = oauth2Client.generateAuthUrl({
        access_type: "offline",
        scope: SCOPES,
        state
    });

    res.redirect(authUrl);
});

// Google redirects here after authorization
app.get("/auth/google/callback", async (req, res) => {
    try {
        if (!req.query.state ||
            req.query.state !== req.session.oauthState) {
            return res.status(403).send("Invalid OAuth state");
        }

        delete req.session.oauthState;

        const { code } = req.query;

        const { tokens } = await oauth2Client.getToken(code);

        // Temporary storage for local development
        req.session.googleTokens = tokens;

        res.send("Google Drive connected successfully!");
    } catch (error) {
        console.error(error);
        res.status(500).send("Google authorization failed");
    }
});

app.get("/drive/test", async (req, res) => {
    try {
        if (!req.session.googleTokens) {
            return res.status(401).json({
                error: "Please connect Google Drive first."
            });
        }

        const testData = {
            application: "LaDS Planner",
            test: true,
            resources: {
                gold: 1500,
                diamonds: 250
            }
        };

        const uploadedFile = await saveBackup(
            req.session.googleTokens,
            testData
        );

        const retrievedData = await loadBackup(
            req.session.googleTokens,
            uploadedFile.id
        );

        res.json({
            message: "Google Drive test successful!",
            uploadedFile: uploadedFile.name,
            fileId: uploadedFile.id,
            retrievedData
        });

    } catch (error) {
        console.error("Drive test failed:", error);

        res.status(500).json({
            error: "Google Drive test failed.",
            details: error.message
        });
    }
});
app.get("/", (req, res) => {
    res.json({
        message: "LaDS Planner API is running"
    });
});
// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(routes);

sequelize.sync({ force: true }).then(async () => {
    // await seedAll()
    await app.listen(PORT, () => {
        console.log(`App Listening on port ${PORT}`)
    });
})
