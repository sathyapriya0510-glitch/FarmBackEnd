const express = require("express");
const app = express();
const connectDB = require("../database/connection");

app.post("/addUserDetails", async (req, res) => {
    const obj = req.body;
    const db = await connectDB();
    const userDetails = await db.collection("userDetails").insertOne(obj);
    res.status(200).json({ message: "User details added successfully", data: userDetails });
});

module.exports = app;