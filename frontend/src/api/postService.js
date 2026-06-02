import axios from "axios";

// const API_URL = "http://localhost:5000/api/posts";
// Replace with your actual Azure IP
const API_URL = "http://20.198.252.4:5000/api/posts";

export const getPosts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createPost = async (postData) => {
  const response = await axios.post(API_URL, postData);
  return response.data;
};
