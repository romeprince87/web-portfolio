const mongoose = require("mongoose");
const path = require("path");

require("dotenv").config({ path: path.resolve(__dirname, "./config.env") });

const DB = process.env.DB_URL;

const databaseConnection = () => {
  mongoose
    .connect(DB)
    .then(() => {
      console.log("Database is connected sucessfully");
    })
    .catch((err) => {
      console.log(err);
    });
};

module.exports = databaseConnection;
