const { JsonWebTokenError } = require("jsonwebtoken");

const exceptionHandler = (err, req, res, next) => {
  if (err instanceof JsonWebTokenError) {
    return res.error(401, "Unauthorized");
  }

  return res.error(500, err.message, err);
};

module.exports = exceptionHandler;
