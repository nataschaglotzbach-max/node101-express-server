const express = require("express");
const morgan = require("morgan");
const data = require("./data.json");

const app = express();

app.use(morgan("dev"));

app.get("/", (req, res) => {
res.status(200).send("It's working!");
});

app.get("/data", (req, res) => {
res.status(200).json(data);
});

module.exports = app;