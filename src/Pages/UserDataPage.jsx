import React, { useEffect, useState } from "react";
import UserCard from "../component/UserCard";
import useFetch from "../Hooks/useFetch";
import Loading from "../UI/Loading";
import Empty from "../UI/Empty";

const UserDataPage = () => {
  const [filteredUser, setFilteredUser] = useState([]);
  const [input, setInput] = useState(localStorage.getItem("searchInput") || "");
  const [sortField, setSortField] = useState(
    localStorage.getItem("sortField") || ""
  );
  const [sortOrder, setSortOrder] = useState(
    localStorage.getItem("sortOrder") || "asc"
  );
  const { data, loading: isLoading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );
  const users = data || [];

  useEffect(() => {
    localStorage.setItem("searchInput", input);
  }, [input]);

  useEffect(() => {
    localStorage.setItem("sortField", sortField);
    localStorage.setItem("sortOrder", sortOrder);
  }, [sortField, sortOrder]);

  function handleInput(event) {
    setInput(event.target.value);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(input);
    }, 300);
    return () => clearTimeout(timer);
  }, [input, users]);

  function handleSearch(input) {
    if (!users || users.length === 0) return;

    let listToSet;

    if (input.trim() === "") {
      listToSet = users;
    } else {
      listToSet = users.filter(
        (u) =>
          u.name.toLowerCase().includes(input.toLowerCase()) ||
          u.email.toLowerCase().includes(input.toLowerCase()) ||
          u.address.city.toLowerCase().includes(input.toLowerCase())
      );
    }

    setFilteredUser(sortList(listToSet));
  }

  function sortList(list) {
    if (!list || list.length === 0) return list;

    const field = sortField || "name";

    return [...list].sort((a, b) => {
      let valA =
        field === "city" ? a.address.city.toLowerCase() : a.name.toLowerCase();
      let valB =
        field === "city" ? b.address.city.toLowerCase() : b.name.toLowerCase();

      return sortOrder === "asc"
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    });
  }

  useEffect(() => {
    if (filteredUser.length === 0) return;
    setFilteredUser((prev) => sortList(prev));
  }, [sortField, sortOrder]);

  if (error) {
    return <Error />;
  }

  return (
    <div className="p-4">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mt-10">
        <input
          type="text"
          className="border px-2 py-1 w-full sm:w-80 rounded-md"
          value={input}
          onChange={handleInput}
          placeholder="Search"
        />
        <select
          className="border px-2 py-1 rounded-md w-full sm:w-auto"
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="name">Name</option>
          <option value="city">City</option>
        </select>
        <select
          className="border px-2 py-1 rounded-md w-full sm:w-auto"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      {isLoading && <Loading />}
      {input && filteredUser.length === 0 && <Empty />}

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredUser.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UserDataPage;
