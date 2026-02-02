const app = require("./app");
const path = require("path");

const databaseConnection = require("./config/database.js");

require("dotenv").config({
  path: path.resolve(__dirname, "./config/config.env"),
});

const port = process.env.PORT;

databaseConnection();

app.listen(port, () => {
  console.log(`server is running on port no ${port}`);
});
