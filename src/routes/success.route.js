const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.success({
    message: "Hello World",
  });
});

module.exports = router;
