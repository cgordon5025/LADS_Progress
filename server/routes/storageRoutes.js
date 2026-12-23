const express = require("express");
const router = express.Router();
const { File } = require("../models");
const {
    PutObjectCommand, HeadObjectCommand
} = require("@aws-sdk/client-s3");
const storage = require("../config/storage");


router.post("/test-upload", async (req, res) => {
    try {
        const command = new PutObjectCommand({
            Bucket: process.env.R2_BUCKET_NAME,
            Key: "test/hello.txt",
            Body: "Hello from LaDS Planner!",
            ContentType: "text/plain"
        });

        await storage.send(command);

        res.status(200).json({
            message: "Successfully uploaded to R2!"
        });

    } catch (error) {
        console.error("R2 upload error:", error);
        res.status(500).json({
            message: "Upload failed"
        });
    }
});

//upload files after manually uploading to CloudFlare- this is present such that we can generate ids within our own db

router.post("/upload-files", async (req, res) => {
    try {
        const { files } = req.body;
        const uploadedFiles = [];

        for (const file of files) {
            // const {category, mimeType, storageKey, fileName}
            const result = await storage.send(
                new HeadObjectCommand({
                    Bucket: process.env.R2_BUCKET_NAME,
                    Key: file.storageKey
                })
            );

            // Create database record
            const newFile = await File.create({
                id: file.id ?? null,
                category: file.category,
                fileName: file.fileName,
                mimeType: "image/jpeg",
                fileSize: result.ContentLength,
                bucketName: process.env.R2_BUCKET_NAME,
                storageKey: file.storageKey
            });

            uploadedFiles.push(newFile);
        }
        res.status(201).json(uploadedFiles);

    } catch (err) {
        console.error("FILE REGISTRATION ERROR:");
        console.error(err);

        res.status(500).json({
            message: err.message,
            name: err.name,
            errors: err.errors || null
        });
    }
})

module.exports = router;