const express = require("express");
const router = express.Router();

const { googleLogin } = require("../services/authService");

router.post("/google/login", async (req, res) => {
    try {
        const { credential } = req.body;

        const result = await googleLogin(credential);

        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(401).json({
            error: "Google login failed"
        });
    }
});

module.exports = router;