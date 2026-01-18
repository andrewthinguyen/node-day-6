const userService = require("../services/user.service");
const userModel = require("../models/user.model");

const getAll = async (req, res) => {
  const page = +req.query.page || 1;
  const result = await userService.pagination(page);
  res.paginate(result);
};

const searchByEmail = async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.error(400, "Thieu tham so q");
  }

  const users = await userModel.searchByEmail(q);
  res.success(users);
};

module.exports = {
  getAll,
  searchByEmail,
};
