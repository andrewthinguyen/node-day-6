const pool = require("../config/database");
class RevokedToken {
  async revoke(accessToken) {
    const [rows] = await pool.query(
      `insert into revoked_tokens (access_token) values (?)`,
      [accessToken]
    );
    return rows;
  }
  async isRevoked(accessToken) {
    const [rows] = await pool.query(
      `select 1 from revoked_tokens where access_token = ? `,
      [accessToken]
    );
    return rows.length > 0;
  }
}

module.exports = new RevokedToken();
