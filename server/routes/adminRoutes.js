const express = require("express");
const router = express.Router();
const { Character } = require("../models");

router.post("/new-char", async (req, res) => {
    try {
        const { name, height, sign, birthday, job, evol, age } = req.body;
        const newChar = await Character.create({
            ...req.body
        })
        res.status(200).json(newChar);
    } catch (err) {
        res.status(500).json(err);
    }
})

module.exports = router;