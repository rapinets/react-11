function Post({ post }) {
  return (
    <li className="text-xl capitalize text-balance text-justify after:text-red-400 inline after:mx-2.5 not-last:after:content-['||']">{post}</li>
  );
}

export default Post;