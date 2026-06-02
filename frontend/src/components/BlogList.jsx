import BlogPost from "./BlogPost";

const BlogList = ({ posts }) => {
  if (posts.length === 0) {
    return <p>No posts yet. Be the first to write one!</p>;
  }

  return (
    <div>
      {posts.map((post) => (
        <BlogPost key={post._id} post={post} />
      ))}
    </div>
  );
};

export default BlogList;
