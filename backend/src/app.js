const express = require("express");
const cors = require("cors");
const env = require("./config/env");
const requestLogger = require("./middlewares/requestLogger");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");
const routes = require("./routes");

const app = express();

app.use(
  cors(
    env.corsOrigin === "*"
      ? {}
      : {
          origin: env.corsOrigin
        }
  )
);
app.use(express.json({ limit: "100kb" }));
app.use(requestLogger);
app.use(routes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
