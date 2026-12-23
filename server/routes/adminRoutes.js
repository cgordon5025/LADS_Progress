const express = require("express");
const router = express.Router();
const { Character } = require("../models");

router.post("/new-char", async (req, res) => {
    try {
        const { id, name, height, sign, birthday, birthMonth, job, evol, age } = req.body;
        const newChar = await Character.create({
            id,
            name,
            height,
            sign,
            birthday,
            birthMonth,
            job,
            evol,
            age
        })
        res.status(200).json(newChar);
    } catch (err) {
        res.status(500).json(err);
    }
})

module.exports = router;