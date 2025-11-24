import React from "react";
import useFetch from "../Hooks/useFetch";
import { useParams } from "react-router-dom";
import Loading from "../UI/Loading";
import Error from "../UI/Error";

const UserDetails = () => {
  const { id } = useParams();

  const {
    data: user,
    loading: userLoading,
    error: userError,
  } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);

  if (userLoading) return <Loading />;
  if (userError) return <Error />;

  return (
    <div className="mt-10 max-w-3xl mx-auto p-4 sm:p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center">
        Name: {user.name}
      </h1>
      <div className="text-base sm:text-lg font-semibold space-y-2">
        <p>Username: {user.username}</p>
        <p>Email: {user.email}</p>
        <p>Phone: {user.phone}</p>
        <div>
          <p>Full Address: {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}</p>
        </div>
        <p>City: {user.address.city}</p>
        <p>Company: {user.company.name}</p>
      </div>
      <hr className="my-6 border-gray-300" />
    </div>
  );
};

export default UserDetails;
