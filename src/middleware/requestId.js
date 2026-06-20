let sequence = 0;

module.exports = function requestId(req, res, next) {
  sequence += 1;

  req.requestId = req.headers["x-request-id"] || `req-${sequence}`;
  res.setHeader("x-request-id", req.requestId);

  next();
};
