import { useState, useEffect } from "react";
import { getPosts } from "./api/postService";
import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";

function App() {
  const [posts, setPosts] = useState([]);

  // Fetch posts on load
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1>Zero Post</h1>

      {/* Pass fetchPosts down so the form can trigger a refresh after submitting */}
      <BlogForm onPostCreated={fetchPosts} />

      {/* Pass the state data down to be rendered */}
      <BlogList posts={posts} />
    </div>
  );
}

export default App;
