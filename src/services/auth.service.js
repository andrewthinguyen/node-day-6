const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const revokeToken = require("../models/revokedToken.model");
const bcrypt = require("bcrypt");
const strings = require("../../utils/strings");

const saltRounds = 10;

async function createAccessAndRefreshToken(user) {
  const payload = {
    sub: user.id,
    exp: Date.now() + 60 * 60 * 1000,
  };
  const { secret } = require("../config/jwt");
  const accessToken = jwt.sign(payload, secret);
  const refreshToken = strings.generateRandomString(32);
  const refreshTtl = new Date(Date.now() + 60 * 60 * 24 * 7 * 1000);

  await userModel.updateRefreshToken(user.id, refreshToken, refreshTtl);
  return {
    user,
    access_token: accessToken,
    access_token_ttl: 3600,
    refresh_token: refreshToken,
    refresh_token_ttl: 60 * 60 * 24 * 30,
  };
}

class AuthService {
  async register(email, password) {
    const hash = await bcrypt.hash(password, saltRounds);
    const insertId = await userModel.create(email, hash);
    const newUser = {
      id: insertId,
      email,
    };
    return createAccessAndRefreshToken(newUser);
  }

  async login(email, password) {
    const user = await userModel.findByEmail(email);
    if (!user) {
      const err = new Error("Unauthorized");
      err.status = 401;
      throw err;
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      const err = new Error("Unauthorized");
      err.status = 401;
      throw err;
    }
    return createAccessAndRefreshToken(user);
  }

  async createAccessTokenfromRFTK(rftk) {
    const user = await userModel.findByRefreshToken(rftk);
    if (!user) {
      const err = new Error("Unauthorized");
      err.status = 401;
      throw err;
    }
    return createAccessAndRefreshToken(user);
  }

  async logout(accessToken) {
    const logout = await revokeToken.revoke(accessToken);
    return "Đăng Xuất Thành Công";
  }
}

module.exports = new AuthService();
