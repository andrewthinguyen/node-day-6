const postService = require("../services/post.service");

const getAll = async (req, res) => {
  const page = +req.query.page || 1;
  const result = await postService.pagination(page, 20, {
    user_id: req.query.user_id,
  });
  res.paginate(result);
};

module.exports = {
  getAll,
};
