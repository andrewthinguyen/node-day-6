function createRateLimiter({ windowMs, maxRequests, message }) {
  //Đếm số request từ IP
  const requestCounts = {};

  return function rateLimiter(req, res, next) {
    const ip = req.ip;
    const now = Date.now();

    //Nếu chưa có IP thì tạo mới IP lần đầu hoặc nếu thời gian request đã vượt qua quãng thời gian trong giới hạn thì set lại count và strart time

    if (!requestCounts[ip] || now - requestCounts[ip].startTime > windowMs) {
      requestCounts[ip] = {
        count: 1,
        startTime: now,
      };
      return next();
    }

    // Trường hợp còn lại tức là request trong khung giời gian nhỏ hơn windowMs
    requestCounts[ip].count += 1;
    //vượt giới hạn => chặn
    if (requestCounts[ip].count > maxRequests) {
      return res.error(429, message);
    }
    //chưa vượt thì cho đi tiếp
    return next();
  };
}

const apiRateLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 100,
  message: "Too many requests",
});

module.exports = {
  createRateLimiter,
  apiRateLimiter,
};
