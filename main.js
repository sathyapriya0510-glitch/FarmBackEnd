
const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const PORT = process.env.PORT;
const getPages = require("./api's/getPages");
const emailTemplates = require("./api's/emailtemplates");
const userDetails = require("./api's/userDetails");
const bodyParser = require("body-parser");
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
// Basic GET API
app.get("/", (req, res) => {
  res.send("Hello! API is working 🚀");
});

app.use("/api",getPages);
app.use("/api",emailTemplates);
app.use("/api",userDetails);
// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
