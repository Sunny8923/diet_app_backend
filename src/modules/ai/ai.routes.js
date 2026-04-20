const express = require("express");
const router = express.Router();

const aiController = require("./ai.controller");
const authMiddleware = require("../../middlewares/auth.middleware");

router.post("/ask", authMiddleware, aiController.ask);

module.exports = router;
