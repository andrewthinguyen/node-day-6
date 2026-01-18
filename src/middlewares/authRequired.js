const jwt = require("jsonwebtoken");
const { secret } = require("../config/jwt");
const userModel = require("../models/user.model");
const revokeToken = require("../models/revokedToken.model");

const authRequired = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.error(401, "Unauthorized");
  }
  const accessToken = authHeader.replace("Bearer", "").trim();

  const payload = jwt.verify(accessToken, secret);

  if (payload.exp < Date.now()) {
    return res.error(401, "Unauthorized");
  }

  const invalidToken = await revokeToken.isRevoked(accessToken);
  if (invalidToken) {
    return res.error(401, "Unauthorized");
  }

  const currentUser = await userModel.findOne(payload.sub);

  if (!currentUser) {
    return res.error(401, "Unauthorized");
  }

  req.user = currentUser;

  next();
};

module.exports = authRequired;
