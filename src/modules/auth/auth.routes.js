const express = require("express");
const router = express.Router();

const authController = require("./auth.controller");
const authMiddleware = require("../../middlewares/auth.middleware");

router.post("/create-user", authController.createUser);
router.post("/login", authController.login);
router.get("/profile", authMiddleware, authController.getProfile);

module.exports = router;
