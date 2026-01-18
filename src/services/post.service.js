const postModel = require("../models/post.model");
const paginationService = require("./pagination.service");

class PostService {
  model = postModel;
  constructor() {
    paginationService.apply(this);
  }

  // async pagination(page) {
  //     const result = await paginationService.apply(postModel, page, 20);
  //     return result;
  // }
}

module.exports = new PostService();
