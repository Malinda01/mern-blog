const BlogPost = ({ post }) => {
  return (
    <article
      style={{
        borderBottom: "1px solid #ddd",
        paddingBottom: "15px",
        marginBottom: "15px",
      }}
    >
      <h2 style={{ margin: "0 0 5px 0" }}>{post.title}</h2>
      <small style={{ color: "#666" }}>
        By <strong>{post.author}</strong> on{" "}
        {new Date(post.createdAt).toLocaleDateString()}
      </small>
      <p>{post.content}</p>
    </article>
  );
};

export default BlogPost;
