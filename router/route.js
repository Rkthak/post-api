const express = require("express");

const Router = express.Router()

const {sharePost, getPost, getOnePost, updatePost, deletePost} = require("../controller/control");

Router.route("/post").post(sharePost);

Router.route("/posts").get( getPost);

Router.route("/posts/:id").get(getOnePost);

Router.route("/post/:id").put(updatePost);

Router.route("/posts/:id").delete(deletePost);

module.exports = Router;