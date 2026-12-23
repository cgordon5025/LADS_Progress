const googleClient = require("../config/google");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const googleLogin = async (credential) => {

    // Verify Google's identity token
    const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();

    const googleId = payload.sub;
    const email = payload.email;

    if (!payload.email_verified) {
        throw new Error("Google email is not verified");
    }

    // Find existing user
    let user = await User.findOne({
        where: { googleId }
    });

    // Create account if one doesn't exist
    if (!user) {
        user = await User.create({
            googleId,
            email,
            username: payload.name
        });
    }

    // Issue Seelie's own JWT
    const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    return {
        token,
        user
    };
};

module.exports = {
    googleLogin
};