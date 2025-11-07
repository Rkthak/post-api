const mongoose = require("mongoose");

const URI = process.env.MONGODB_URL;

mongoose.connect(URI).then(()=>{
    console.log("mongodb connected");
}).catch((e)=>{
    console.error(e,"error");
})