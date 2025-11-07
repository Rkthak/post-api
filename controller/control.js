const Post = require("../model/mongoosemodel");

const sharePost = async (req,res)=>{
    try {
        const Posts = await Post.create(req.body);
        
        res.status(201).json(Posts)
    } catch (error) {
        res.status(400).json("post error")
    }
} 

const getPost = async (req,res)=>{
    try {
        const post =await Post.find()
        
        res.status(200).json(post)
    } catch (error) {
        res.status(404).json("post not found")
        
    }
}

const getOnePost =  async (req,res)=>{
    try {
        const id = req.params.id;
        
        const onePost = await Post.findOne({userName : id});
        
        res.status(200).json(onePost.postDetail);
        
    } catch (error) {
    res.status(404).json("post not found")
    
}
}

const updatePost = async (req,res) =>{
    const id = req.params.id;
    
    const updtData = req.body;
    try {

        const updatedPost = await Post.findOneAndUpdate({userName : id}, updtData, { new: true });
        if (!updatedPost) return res.status(404).send('Post not found');
        res.json(updatedPost);
        
    } catch (error) {
        res.status(500).json("internal server error");
    }
}

const deletePost = async (req,res) =>{
    const {id} = req.params;

    try {
        const delt = await Post.deleteOne({userName : id});
        if(!delt) return res.status(404).json("post deleted or not found")
        res.status(200).json("post deleted")
    } catch (error) {
        res.status(500).json("server error")
    }
}

module.exports = {sharePost, getPost, getOnePost, updatePost, deletePost}