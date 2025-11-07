const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    userName :  String,
    email : String,
    postDetail : String
})

const Post = new mongoose.model("Post",userSchema);

module.exports = Post;