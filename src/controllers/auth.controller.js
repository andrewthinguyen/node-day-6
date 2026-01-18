const authService = require("../services/auth.service");

const register = async (req, res) => {
  const { email, password } = req.body;
  const newUser = await authService.register(email, password);

  res.success(newUser, 201);
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const result = await authService.login(email, password);

  res.success(result, 200);
};

const logout = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.error(401, "Unauthorized");
  }
  const revokedToken = authHeader.replace("Bearer", "").trim();

  const result = await authService.logout(revokedToken);
  res.success(result, 200);
};

const getCurrentUser = async (req, res) => {
  res.success(req.user);
};

const refreshToken = async (req, res) => {
  const refreshToken = req.body.refresh_token;

  const user = await authService.createAccessTokenfromRFTK(refreshToken);

  res.success(user, 200);
};

module.exports = {
  register,
  login,
  getCurrentUser,
  refreshToken,
  logout,
};
