import React, { useState, useEffect } from "react";
import API from "../../api";
import "./index.css";

const UserForm = ({ selectedUser, onSuccess }) => {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", department: "" });

  useEffect(() => {
    if (selectedUser) {
      setForm({
        ...selectedUser,
        id: selectedUser.id || selectedUser._id
      });
    } else {
      setForm({ firstName: "", lastName: "", email: "", department: "" });
    }
  }, [selectedUser]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email || !form.department) {
      alert("All fields are required");
      return;
    }

    try {
      let savedUser;
      if (form.id) {
        const res = await API.put(`/users/${form.id}`, form);
        savedUser = res.data;
      } else {
        const res = await API.post("/users", form);
        savedUser = res.data;
      }
      onSuccess(savedUser); // 👈 send new/updated user back to UserList
      setForm({ firstName: "", lastName: "", email: "", department: "" });
    } catch (err) {
      console.error(err);
      alert("Error saving user. Please try again.");
    }
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} />
      <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="department" placeholder="Department" value={form.department} onChange={handleChange} />
      <button type="submit">{selectedUser ? "Update" : "Add"} User</button>
      <button type="button" onClick={() => onSuccess(null)}>Cancel</button>
    </form>
  );
};

export default UserForm;
