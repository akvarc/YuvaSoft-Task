import React, { useState } from "react";
import useFetch from "../Hooks/useFetch";
import { useParams } from "react-router-dom";
import Loading from "../UI/Loading";

const Post = () => {
  const { id } = useParams();
  const {
    data: posts,
    loading: postLoading,
    error: postError,
  } = useFetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);
  const [openPostId, setOpenPostId] = useState(null);
  if (postLoading) {
    return <h1 className="text-3xl  mt-40">Loading Post...</h1>;
  }
  return (
    <>
      {postError && <p className="text-red-500 font-semibold">{postError}</p>}

      {!postLoading && !postError && (
        <h2 className="text-2xl font-bold mb-3">Posts</h2>
      )}
      {!postLoading &&
        !postError &&
        posts.map((post) => (
          <div
            key={post.id}
            className="border rounded-lg mx-100 p-3 mb-3 shadow hover:scale-105 hover:bg-stone-200"
          >
            <h3
              className="font-semibold text-lg cursor-pointer"
              onClick={() =>
                setOpenPostId(openPostId === post.id ? null : post.id)
              }
            >
              {post.title}
            </h3>

            {openPostId === post.id && (
              <p className="mt-2 text-gray-700">{post.body}</p>
            )}
          </div>
        ))}
    </>
  );
};

export default Post;
