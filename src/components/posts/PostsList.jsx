
import Loader from "../Loader/Loader";
import Post from "./Post";

function PostsList({ postsList, loding, error }) {
  return (
    <>
      {loding && <Loader />}
      {error && <p>{error}</p>}
      <ul>
        {postsList.map((post) => (
          <Post key={post.id} post={post.title} />
        ))}
      </ul>
    </>
  );
}

export default PostsList;