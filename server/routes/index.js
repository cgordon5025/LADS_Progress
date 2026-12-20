const router = require('express').Router();
const storageRoutes = require("./storageRoutes")
const memoryRoutes = require("./memoryRoutes")
const adminRoutes = require("./adminRoutes")
router.use("/storage", storageRoutes);
router.use("/memory", memoryRoutes);
router.use("/admin", adminRoutes);
module.exports = router;