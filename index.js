require("dotenv").config()
const express = require("express");
const Router = require("./router/route");
require("./db/dbconn");
const app = express();

app.use(express.json());

app.use("/api",Router);

const PORT = 3000;

app.listen(PORT,()=>{
    console.log(`port is running on ${PORT}`);
})