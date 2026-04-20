const express = require("express");
const router = express.Router();

const dietController = require("./diet.controller");
const authMiddleware = require("../../middlewares/auth.middleware");

router.get("/plan", authMiddleware, dietController.getDiet);

module.exports = router;
