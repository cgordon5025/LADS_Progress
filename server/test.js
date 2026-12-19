const path = require("path");
const dotenv = require("dotenv");

const envPath = path.join(__dirname, ".env");

console.log("Looking for .env at:", envPath);

const result = dotenv.config({ path: envPath });

console.log("Dotenv error:", result.error);
console.log("Loaded variables:", Object.keys(result.parsed || {}));
console.log("Client ID loaded:", !!process.env.GOOGLE_CLIENT_ID);