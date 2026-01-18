const express = require("express");
const router = express.Router();
const conversationController = require("../controllers/conversation.controller");
const authRequired = require("../middlewares/authRequired");

router.post("/", authRequired, conversationController.createNewChat);
router.get("/", authRequired, conversationController.getMyConversations);
router.post(
  "/:id/participants",
  authRequired,
  conversationController.addParticipant
);
router.post("/:id/messages", authRequired, conversationController.sendMessage);
router.get("/:id/messages", authRequired, conversationController.getMessages);
module.exports = router;
