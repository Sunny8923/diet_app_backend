const express = require("express");
const router = express.Router();

const authRoutes = require("../modules/auth/auth.routes");
const userRoutes = require("../modules/user/user.routes");
const dietRoutes = require("../modules/diet/diet.routes");
const aiRoutes = require("../modules/ai/ai.routes");

router.use("/auth", authRoutes);
router.use("/user", userRoutes);
router.use("/diet", dietRoutes);
router.use("/ai", aiRoutes);

module.exports = router;
