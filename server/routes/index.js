const router = require('express').Router();
const storageRoutes = require("./storageRoutes")
const memoryRoutes = require("./memoryRoutes")
const adminRoutes = require("./adminRoutes")
const authRoutes = require("./authRoutes")
const googleDriveRoutes = require("./googleDriveRoutes")

router.use("/auth", googleDriveRoutes);
router.use("/storage", storageRoutes);
router.use("/memory", memoryRoutes);
router.use("/admin", adminRoutes);
router.use("/auth", authRoutes);
module.exports = router;