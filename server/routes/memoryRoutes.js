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
router.post("/new-memory/bulk", async (req, res) => {
    try {
        const { memories } = req.body;
        const uploadedMems = [];
        for (const memory of memories) {
            const newMemory = await Memory.create({
                id: memory.id ?? null,
                name: memory.name,
                character_id: memory.character_id,
                bannerType: memory.bannerType,
                bannerName: memory.bannerName?.length > 1
                    ? memory.bannerName
                    : memory.name.split(": ")[1] ?? memory.name,
                stellactrum: memory.stellactrum,
                placement: memory.placement,
                rarity: memory.rarity,
                talent: memory.talent,
                thumbnail_id: memory.thumbnail_id,
                video_id: memory.video_id?.length > 1 ? memory.video_id : null
            });
            uploadedMems.push(newMemory);
        }

        res.status(201).json(uploadedMems);
    } catch (err) {
        res.status(400).json(err);
    }
})
module.exports = router;