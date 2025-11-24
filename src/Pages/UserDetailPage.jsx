import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../UI/Loading";
import useFetch from "../Hooks/useFetch";
import Post from "../component/Post";
import UserDetails from "../component/UserDetails";

const UserDetailPage = () => {
  return (
    <div className="p-5 text-center">
      <UserDetails />

      <Post />
    </div>
  );
};

export default UserDetailPage;
