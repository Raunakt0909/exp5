
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/exp5")
.then(()=>console.log("DB connected"));

app.set("view engine","ejs");

app.use("/api/products", require("./routes/productRoutes"));
app.use("/students", require("./routes/studentRoutes"));
app.use("/api/catalog", require("./routes/catalogRoutes"));

app.get("/", (req,res)=>res.send("EXP5 ALL RUNNING"));

app.listen(3000, ()=>console.log("Server started"));
