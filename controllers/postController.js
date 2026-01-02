import Post from "../models/Post.js";
export const createPost = async (req, res) => {
    try{
        const{title,content}=req.body;
        if(!title||!content){
            return res.status(400).json({
        message: "Title and content are required",
      });
        }
        const post=await Post.create({
            title,
            content,
            author: req.user._id,
        });
        res.status(201).json({
           message: "Post created successfully",
           post,
    });

    }catch(error){
        res.status(500).json({ message: error.message });
    }
}
export const getAllPosts=async(req,res)=>{
    try{
        const post = await Post.find().populate("author", "name email");

        res.status(200).json(post);

    }catch{
        res.status(500).json({ message: error.message });
    }
}
export const getPostById=async(req,res)=>{
    try{
         const post = await Post.findById(req.params.id)
      .populate("author", "name email");
      if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json(post);

    }catch(error){
        res.status(500).json({ message: error.message });
    }
}



export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    // find post
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // ownership check
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this post",
      });
    }

    // update fields
    if (title) post.title = title;
    if (content) post.content = content;

    await post.save();

    res.status(200).json({
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};






export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    // find post
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // ownership check
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this post",
      });
    }

    // 🔹 Updated: use deleteOne
    await Post.deleteOne({ _id: id });

    res.status(200).json({
      message: "Post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

