function getConfig() {
  return {
    port: Number(process.env.PORT || 3000),
    env: process.env.NODE_ENV || "development",
    appName: process.env.APP_NAME || "ambiguity-express-sample"
  };
}

module.exports = {
  getConfig
};
