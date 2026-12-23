const express = require("express");
const router = express.Router();

const authService = require("../services/authService");

router.post("/google", async (req, res) => {
    try {
        const { credential } = req.body;

        const result = await authService.googleLogin(credential);

        res.json(result);

    } catch (error) {
        res.status(401).json({
            error: error.message
        });
    }
});

module.exports = router;