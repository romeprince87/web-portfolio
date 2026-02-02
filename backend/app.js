const express = require("express");
const app = express();
const cors = require("cors");
const multer = require("multer");
const upload = multer();

app.use(
  cors({
    origin: "http://localhost:5000",
  })
);

app.use(express.json());

const contact = require("./routes/contactRoute");

app.use("/api/v1", upload.none(), contact);

module.exports = app;
