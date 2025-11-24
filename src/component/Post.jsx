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
    return <h1 className="text-2xl sm:text-3xl mt-10 text-center">Loading Post...</h1>;
  }

  return (
    <div className="px-4 sm:px-6 lg:px-10 max-w-3xl mx-auto">
      {postError && <p className="text-red-500 font-semibold">{postError}</p>}

      {!postLoading && !postError && (
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center">Posts</h2>
      )}

      {!postLoading &&
        !postError &&
        posts.map((post) => (
          <div
            key={post.id}
            className="border rounded-lg p-3 sm:p-5 mb-3 shadow transition-transform duration-200 hover:scale-105 hover:bg-stone-200"
          >
            <h3
              className="font-semibold text-base sm:text-lg cursor-pointer"
              onClick={() =>
                setOpenPostId(openPostId === post.id ? null : post.id)
              }
            >
              {post.title}
            </h3>

            {openPostId === post.id && (
              <p className="mt-2 text-gray-700 text-sm sm:text-base">{post.body}</p>
            )}
          </div>
        ))}
    </div>
  );
};

export default Post;
