const express = require("express");
const router = express.Router();
const { Memory } = require("../models")
router.post("/new-memory/single", async (req, res) => {
    try {
        const body = req.body;
        const newMemory = await Memory.create({
            ...body
        });
        res.status(200).json(newMemory);
    } catch (err) {
        res.status(400).json(err);
    }
})

module.exports = router;