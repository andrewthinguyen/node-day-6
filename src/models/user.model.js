const pool = require("../config/database");

class User {
  async findAll(limit, offset) {
    const [rows] = await pool.query(
      `select * from users limit ${limit} offset ${offset} `
    );
    return rows;
  }
  async findOne(id) {
    const [rows] = await pool.query(
      `select id, email from users where id = ?`,
      id
    );
    return rows[0];
  }

  async count() {
    const [rows] = await pool.query("select count(*) as count from users");
    return rows[0].count;
  }
  async create(email, password) {
    const [{ insertId }] = await pool.query(
      `insert into users (email,password) values ("${email}", "${password}")`
    );
    return insertId;
  }
  async findByEmail(email) {
    const query = `select id, email, password from users where email = ?`;
    const [rows] = await pool.query(query, [email]);
    return rows[0];
  }

  async searchByEmail(keyword, limit = 20) {
    const query = `select id, email from users where email like ? limit ?`;
    const [rows] = await pool.query(query, [`%${keyword}%`, limit]);
    return rows;
  }

  async findByIds(ids = []) {
    if (!ids.length) return [];
    const query = `select id, email from users where id in (?)`;
    const [rows] = await pool.query(query, [ids]);
    return rows;
  }

  async updateRefreshToken(id, token, ttl) {
    const query = `update users set refresh_token =?, refresh_expired_at=? where id =?`;
    const [{ affectedRows }] = await pool.query(query, [token, ttl, id]);
    return affectedRows;
  }
  async findByRefreshToken(token) {
    const query =
      "select * from users where refresh_token = ? and refresh_expired_at >= now()";
    const [rows] = await pool.query(query, [token]);

    return rows[0];
  }
}

module.exports = new User();
