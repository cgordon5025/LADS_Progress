require("dotenv").config();
require("./models")
const express = require("express");
const session = require("express-session");
const cors = require("cors");
const crypto = require("crypto");
const { google } = require("googleapis");

const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");
const { typeDefs, resolvers, createContext } = require("./graphql");
const { saveBackup, loadBackup } = require("./services/googleDrive");
const routes = require("./routes")
const sequelize = require("./config/connection");
const { print } = require("graphql");

// console.log("typeDefs:", typeof typeDefs);
// console.log("typeDefs value:", print(typeDefs));
// console.log("Has Query:", print(typeDefs).includes("type Query"));

const PORT = process.env.PORT || 5001;
const app = express();
const server = new ApolloServer({
    typeDefs,
    resolvers,
});
const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
);
const SCOPES = [
    "https://www.googleapis.com/auth/drive.appdata"
];

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors({
    origin: "https://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use(session({
    secret: process.env.SESSION_SECRET || "local-development-secret",
    resave: false,
    saveUninitialized: false
}));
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

// app.get("/drive/test", async (req, res) => {
//     try {
//         if (!req.session.googleTokens) {
//             return res.status(401).json({
//                 error: "Please connect Google Drive first."
//             });
//         }

//         const testData = {
//             application: "LaDS Planner",
//             test: true,
//             resources: {
//                 gold: 1500,
//                 diamonds: 250
//             }
//         };

//         const uploadedFile = await saveBackup(
//             req.session.googleTokens,
//             testData
//         );

//         const retrievedData = await loadBackup(
//             req.session.googleTokens,
//             uploadedFile.id
//         );

//         res.json({
//             message: "Google Drive test successful!",
//             uploadedFile: uploadedFile.name,
//             fileId: uploadedFile.id,
//             retrievedData
//         });

//     } catch (error) {
//         console.error("Drive test failed:", error);

//         res.status(500).json({
//             error: "Google Drive test failed.",
//             details: error.message
//         });
//     }
// });
app.get("/", (req, res) => {
    res.json({
        message: "LaDS Planner API is running"
    });
});

app.use(routes);

async function startServer() {
    try {
        await sequelize.authenticate();

        console.log(await sequelize.getDatabaseName());
        console.log("PostgreSQL connection established successfully.");

        await sequelize.sync({ alter: true });

        await server.start();

        app.use("/graphql",

            expressMiddleware(server, {
                context: async ({ req, res }) => createContext({ req, res })
            }));

        app.listen(PORT, () => {
            console.log(`App Listening on port ${PORT}`);
            console.log(`GraphQL available at http://localhost:${PORT}/graphql`);
        });
    } catch (error) {
        console.error("Unable to start server:", error);
        process.exit(1);
    }
}

startServer();