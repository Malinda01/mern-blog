import express from "express";
import { getPosts, createPost } from "../controllers/blogController.js";

const router = express.Router();

// The base route will be "/api/posts", defined in server.js
router.get("/", getPosts);
router.post("/", createPost);

export default router;
