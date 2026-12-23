const jwt = require("jsonwebtoken");
const { User } = require("../models");
const createContext = async ({ req }) => {
    let user = null;
    const token = req.headers.authorization?.split(" ")[1] || "";
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            user = await User.findById(decoded.id);
        } catch (error) {
            console.error("Error verifying token:", error);
        }
    }
    return { user };
};

module.exports = createContext;