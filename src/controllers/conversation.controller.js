const conversationService = require("../services/conversation.service");
const userModel = require("../models/user.model");

const createNewChat = async (req, res) => {
  const { name, type, participant_ids } = req.body;

  if (!name || !type) {
    return res.error(400, "Thieu thong tin cuoc tro chuyen");
  }

  const participants = Array.isArray(participant_ids) ? participant_ids : [];
  const uniqueParticipants = [
    ...new Set([req.user.id, ...participants].map((id) => Number(id))),
  ].filter(Boolean);
  const existingUsers = await userModel.findByIds(uniqueParticipants);
  const existingIds = new Set(existingUsers.map((user) => user.id));
  const missingIds = uniqueParticipants.filter((id) => !existingIds.has(id));
  if (missingIds.length) {
    return res.error(400, `User khong ton tai: ${missingIds.join(",")}`);
  }

  const newChat = await conversationService.create(
    name,
    type,
    uniqueParticipants,
    req.user.id
  );
  res.success(newChat);
};

const getMyConversations = async (req, res) => {
  const conversations = await conversationService.getByUser(req.user.id);
  res.success(conversations);
};

const addParticipant = async (req, res) => {
  const { id } = req.params;
  const { user_id } = req.body;

  if (!user_id) {
    return res.error(400, "Thieu user_id");
  }

  const existingUsers = await userModel.findByIds([Number(user_id)]);
  if (!existingUsers.length) {
    return res.error(404, "Khong tim thay user");
  }

  const result = await conversationService.addParticipant(id, user_id);
  if (!result) {
    return res.error(404, "Khong tim thay conversation");
  }
  if (result.error === "not_group") {
    return res.error(400, "Chi cho phep them vao group chat");
  }

  res.success(result);
};

const sendMessage = async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;

  if (!content) {
    return res.error(400, "Thieu noi dung");
  }

  const message = await conversationService.sendMessage(
    id,
    req.user.id,
    content
  );
  res.success(message);
};

const getMessages = async (req, res) => {
  const { id } = req.params;
  const messages = await conversationService.getMessages(id);
  res.success(messages);
};

module.exports = {
  createNewChat,
  getMyConversations,
  addParticipant,
  sendMessage,
  getMessages,
};
