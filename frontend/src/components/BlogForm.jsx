import { useState } from "react";
import { createPost } from "../api/postService";

const BlogForm = ({ onPostCreated }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    content: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author || !formData.content) return;

    try {
      await createPost(formData);
      setFormData({ title: "", author: "", content: "" }); // Clear form
      onPostCreated(); // Tell App.jsx to fetch the updated list
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        marginBottom: "30px",
      }}
    >
      <input
        type="text"
        placeholder="Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        style={{ padding: "8px" }}
      />
      <input
        type="text"
        placeholder="Author"
        value={formData.author}
        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
        style={{ padding: "8px" }}
      />
      <textarea
        placeholder="What's on your mind?"
        value={formData.content}
        rows="4"
        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        style={{ padding: "8px" }}
      />
      <button
        type="submit"
        style={{
          padding: "10px",
          background: "#333",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Publish Post
      </button>
    </form>
  );
};

export default BlogForm;
