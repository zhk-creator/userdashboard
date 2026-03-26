
import React, { useEffect, useState } from "react";
import UserTable from "./UserTable";
import SearchBar from "./SearchBar";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortField) return 0;

    let valA = sortField === "company" ? a.company.name : a.name;
    let valB = sortField === "company" ? b.company.name : b.name;

    return order === "asc"
      ? valA.localeCompare(valB)
      : valB.localeCompare(valA);
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Directory Dashboard</h2>

      <SearchBar search={search} setSearch={setSearch} />

      <div style={{ margin: "10px 0" }}>
        <button onClick={() => {
          setSortField("name");
          setOrder(order === "asc" ? "desc" : "asc");
        }}>
          Sort by Name
        </button>

        <button onClick={() => {
          setSortField("company");
          setOrder(order === "asc" ? "desc" : "asc");
        }}>
          Sort by Company
        </button>
      </div>

      <UserTable users={sortedUsers} />
    </div>
  );
};

export default Dashboard;
