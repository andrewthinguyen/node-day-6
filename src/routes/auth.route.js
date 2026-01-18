const express = require("express");
const router = express.Router();
const authRoute = require("../controllers/auth.controller");
const authRequired = require("../middlewares/authRequired");

router.post("/register", authRoute.register);
router.post("/login", authRoute.login);
router.post("/me", authRequired, authRoute.getCurrentUser);
router.use("/refresh-token", authRoute.refreshToken);
router.post("/logout", authRoute.logout);
module.exports = router;
