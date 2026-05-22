const express = require("express");
const morgan = require("morgan");
const data = require("./data.json");

const app = express();
const port = 3000;

app.use(morgan("dev"));

app.get("/", function (req, res) {
  res.status(200).send("It's working");
});

app.get("/data", function (req, res) {
  res.status(200).json(data);
});

module.exports = app;