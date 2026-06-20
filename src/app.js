const express = require("express");
const morgan = require("morgan");

const healthRouter = require("./routes/health");
const taskRouter = require("./routes/tasks");
const requestId = require("./middleware/requestId");

function createApp(options = {}) {
  const app = express();

  app.use(morgan(options.logFormat || "dev"));
  app.use(express.json());
  app.use(requestId);

  app.locals.startedAt = new Date().toISOString();

  app.get("/", (req, res) => {
    res.json({
      name: "ambiguity-express-sample",
      status: "ok",
      requestId: req.requestId
    });
  });

  app.use("/health", healthRouter);
  app.use("/api/tasks", taskRouter);

  // TODO: replace with shared error response format
  app.use((req, res) => {
    res.status(404).json({
      error: "Not Found",
      path: req.path
    });
  });

  return app;
}

module.exports = {
  createApp
};
