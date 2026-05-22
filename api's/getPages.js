const express = require("express");
const app = express();
const connectDB = require("../database/connection");

app.get("/getPageDetails",async (req, res) =>{
    const db = await connectDB();
    const pages = await db.collection("pages").find().toArray();
    res.status(200).json({message:"Page details fetched successfully",Data:pages});
});

module.exports = app;