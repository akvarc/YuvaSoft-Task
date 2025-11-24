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
  if (userLoading) {
    return <Loading />;
  }
  if (userError){
    return <Error/>
  }
  return (
    <><div className="mt-20 ">
      <h1 className="text-3xl font-bold mb-4">Name : {user.name}</h1>
      <div className="font-semibold"><p>UserName : {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <div className="flex justify-center">
        Full Address : {" "}
        <p>
          Street : {user.address.street},Suite : {user.address.suite},City:{user.address.city},
          Zipcode :{user.address.zipcode}
        </p>
      </div>
      <p>City: {user.address.city}</p>
      <p>Company: {user.company.name}</p>
      </div>
      <hr className="my-8 w-300 m-auto" />
      </div>
    </>
  );
};

export default UserDetails;
