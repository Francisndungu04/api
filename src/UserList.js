import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css"; // optional: for custom styling

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return (
    <div className="user-list-container">
      <h1>User List</h1>
      {listOfUser.map((user) => (
        <div key={user.id} className="user-card">
          <h3>{user.name}</h3>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Username:</strong> {user.username}
          </p>
        </div>
      ))}
    </div>
  );
};

export default UserList;
