const express = require("express");

const router = express.Router();

router.get("/", () => {
  throw Error("Test exception");
});

module.exports = router;
