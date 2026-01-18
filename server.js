require("dotenv").config();
const express = require("express");
const appRoute = require("./src/routes");
const response = require("./src/middlewares/responseFormat");
const exceptionHandler = require("./src/middlewares/exceptionHandler");
const notFound = require("./src/middlewares/notFoundHandler");
const { apiRateLimiter } = require("./src/middlewares/rateLimiter");
require("./src/config/database");

const app = express();
const port = 3000;

app.use(express.json());

app.use(response);

app.use("/api", apiRateLimiter, appRoute);

app.use(notFound);
app.use(exceptionHandler);

app.listen(port, () => {
  console.log("Running on localhost:" + port);
});
