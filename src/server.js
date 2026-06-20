const { createApp } = require("./app");
const { getConfig } = require("./config");

const config = getConfig();
const app = createApp();

app.listen(config.port, () => {
  console.log(`Server listening on port ${config.port}`);
});
