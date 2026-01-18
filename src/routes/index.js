const express = require("express");

const router = express.Router();

const userRoute = require("./user.route");
const usersRoute = require("./users.route");
const postRoute = require("./post.route");
const errorRoute = require("./error.route");
const successRoute = require("./success.route");
const authRoute = require("./auth.route");
const conversationsRoute = require("./conversations.route");

router.use("/users", userRoute);
router.use("/users", usersRoute);
router.use("/posts", postRoute);
router.use("/test-success", successRoute);
router.use("/test-error", errorRoute);
router.use("/auth", authRoute);
router.use("/conversations", conversationsRoute);

module.exports = router;
