import Blog from "../models/Blog.js";

// GET all posts
export const getPosts = async (req, res) => {
  try {
    const posts = await Blog.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST a new blog
export const createPost = async (req, res) => {
  try {
    const newPost = new Blog(req.body);
    await newPost.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
