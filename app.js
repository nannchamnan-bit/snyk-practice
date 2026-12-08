// WARNING: This code is intentionally insecure, for Snyk practice only.
const express = require("express");
const mysql = require("mysql");
const _ = require("lodash");
const app = express();

app.use(express.json());

// Hardcoded credentials
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "123456",
  database: "shop"
});

// SQL Injection: user input is put directly into the query
app.get("/product", (req, res) => {
  const id = req.query.id;
  db.query("SELECT * FROM products WHERE id = " + id, (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

// Cross-Site Scripting (XSS): user input is shown without escaping
app.get("/hello", (req, res) => {
  res.send("<h1>Hello " + req.query.name + "</h1>");
});

// Prototype pollution: merging untrusted input with an old lodash version
app.post("/settings", (req, res) => {
  const settings = _.merge({}, req.body);
  res.json(settings);
});

app.listen(3000, () => console.log("Running on http://localhost:3000"));
