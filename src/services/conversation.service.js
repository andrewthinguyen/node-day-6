const conversationModel = require("../models/conversation.model");

const create = async (name, type, participant_ids, currentUserId) => {
  const participants = Array.isArray(participant_ids) ? participant_ids : [];
  const result = await conversationModel.createChat(
    currentUserId,
    name,
    type,
    participants
  );
  return result;
};

const getByUser = async (userId) => {
  return conversationModel.findByUserId(userId);
};

const addParticipant = async (conversationId, userId) => {
  return conversationModel.addParticipant(conversationId, userId);
};

const sendMessage = async (conversationId, senderId, content) => {
  return conversationModel.createMessage(conversationId, senderId, content);
};

const getMessages = async (conversationId) => {
  return conversationModel.getMessages(conversationId);
};

module.exports = {
  create,
  getByUser,
  addParticipant,
  sendMessage,
  getMessages,
};
