const pool = require("../config/database");

const normalizeParticipantIds = (ids) => {
  if (!ids) return [];
  if (Array.isArray(ids)) {
    return [...new Set(ids.map((id) => Number(id)).filter(Boolean))];
  }
  return [];
};

const createChat = async (createdBy, name, type, participant_ids) => {
  const participants = normalizeParticipantIds(participant_ids);
  const [result] = await pool.query(
    "insert into conversations (created_by, name, type) values (?, ?, ?)",
    [createdBy, name, type]
  );

  const conversationId = result.insertId;
  const uniqueParticipants = new Set(participants);
  uniqueParticipants.add(Number(createdBy));
  const values = [...uniqueParticipants].map((userId) => [
    conversationId,
    userId,
  ]);

  if (values.length) {
    await pool.query(
      "insert into conversation_participants (conversation_id, user_id) values ?",
      [values]
    );
  }

  return {
    id: conversationId,
    created_by: Number(createdBy),
    name,
    type,
    participant_ids: [...uniqueParticipants],
  };
};

const findById = async (id) => {
  const [rows] = await pool.query(
    "select id, created_by, name, type from conversations where id = ?",
    [id]
  );
  return rows[0] || null;
};

const findByUserId = async (userId) => {
  const [rows] = await pool.query(
    `select c.id, c.created_by, c.name, c.type
     from conversations c
     join conversation_participants cp on cp.conversation_id = c.id
     where cp.user_id = ?`,
    [userId]
  );
  return rows;
};

const addParticipant = async (conversationId, userId) => {
  const conversation = await findById(conversationId);
  if (!conversation) return null;
  if (conversation.type !== "group") {
    return { error: "not_group" };
  }

  const [exists] = await pool.query(
    "select 1 from conversation_participants where conversation_id = ? and user_id = ?",
    [conversationId, userId]
  );
  if (!exists.length) {
    await pool.query(
      "insert into conversation_participants (conversation_id, user_id) values (?, ?)",
      [conversationId, userId]
    );
  }

  return conversation;
};

const createMessage = async (conversationId, senderId, content) => {
  const [result] = await pool.query(
    "insert into messages (conversation_id, sender_id, content) values (?, ?, ?)",
    [conversationId, senderId, content]
  );

  return {
    id: result.insertId,
    conversation_id: Number(conversationId),
    sender_id: Number(senderId),
    content,
  };
};

const getMessages = async (conversationId) => {
  const [rows] = await pool.query(
    `select m.id, m.content, m.sender_id, m.created_at, u.email as sender_email
     from messages m
     join users u on u.id = m.sender_id
     where m.conversation_id = ?
     order by m.created_at asc, m.id asc`,
    [conversationId]
  );
  return rows;
};

module.exports = {
  createChat,
  findById,
  findByUserId,
  addParticipant,
  createMessage,
  getMessages,
};
