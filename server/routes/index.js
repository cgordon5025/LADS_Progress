const router = require('express').Router();
const storageRoutes = require("./storageRoutes")
const memoryRoutes = require("./memoryRoutes")
router.use("/storage", storageRoutes);
router.use("/memory", memoryRoutes);

module.exports = router;