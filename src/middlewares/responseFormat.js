const respone = (req, res, next) => {
  res.success = (data, status = 200, passsPros = {}) => {
    res.status(status).json({
      status: "success",
      data,
      ...passsPros,
    });
  };

  res.paginate = (rows, pagination) => {
    res.success(rows, 200, {
      pagination,
    });
  };

  res.error = (status, message, error = null) => {
    res.status(status).json({
      status: status,
      message: String(message),
      error,
    });
  };
  next();
};

module.exports = respone;
