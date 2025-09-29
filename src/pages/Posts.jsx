import PostsList from "@/components/posts/PostsList";
import { fetchPosts } from "@/redux/slices/posts/postsThunks";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

function Posts() {
  const { posts, loading, error } = useSelector((state) => state.posts)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchPosts())
  }, [dispatch])

  return (
    <div className="max-w-7xl mx-auto px-4">
      <PostsList postsList={posts} loding={loading} error={error} />
    </div>
  );
}

export default Posts;