import React, { useState, useEffect } from "react";
import axios from "axios";
import UserForm from "../UserForm";
import "./index.css";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users");
      setUsers(Array.isArray(res.data) ? res.data : res.data.data || []);
    } catch (err) {
      alert("Error fetching users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearch = (e) => setSearch(e.target.value);

  const filteredUsers = users.filter(
    (u) =>
      u.firstName.toLowerCase().includes(search.toLowerCase()) ||
      u.lastName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.department.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    setEditUser(null);
    setShowForm(true);
  };

  const handleEdit = (user) => {
    setEditUser(user);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this user?")) {
      await axios.delete(`http://localhost:5000/users/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  // 👇 handles both Add and Update optimistically
  const handleFormClose = (savedUser) => {
    setShowForm(false);

    if (savedUser) {
      if (savedUser.id) {
        // update existing
        setUsers((prev) => prev.map((u) => (u.id === savedUser.id ? savedUser : u)));
      } else {
        // add new
        setUsers((prev) => [...prev, savedUser]);
      }
    }
  };

  return (
    <div className="user-list">
      <div className="top-bar">
        <input type="text" placeholder="Search..." value={search} onChange={handleSearch} />
        <button onClick={handleAdd}>Search</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>First Name</th><th>Last Name</th><th>Email</th><th>Department</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.firstName}</td>
              <td>{u.lastName}</td>
              <td>{u.email}</td>
              <td>{u.department}</td>
              <td>
                <button onClick={() => handleEdit(u)}>Edit</button>
                <button onClick={() => handleDelete(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showForm && <UserForm selectedUser={editUser} onSuccess={handleFormClose} />}
    </div>
  );
};

export default UserList;
