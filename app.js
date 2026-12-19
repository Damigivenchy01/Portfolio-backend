const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");

const projectRouter = require("./router/projectRoutes");

const app = express();
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/v1/project", projectRouter);

app.use((req, res, next) => {
  res.status(404).json({
    status: "fail",
    message: `Cant find ${req.originalUrl} on the server`,
  });
});

module.exports = app;
