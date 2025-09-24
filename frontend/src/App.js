import React, { useState } from "react";
import UserList from "./components/UserList";
import UserForm from "./components/UserForm";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleSuccess = () => {
    setRefresh(!refresh);
    setSelectedUser(null);
  };

  return (
    <div className="App">
      <h1 className="heading">User Management</h1>
      <UserForm selectedUser={selectedUser} onSuccess={handleSuccess} />
      <UserList
        refresh={refresh}
        onEdit={(u) => setSelectedUser(u)}
        onDelete={async (id) => {
          await fetch(`http://localhost:5000/users/${id}`, { method: "DELETE" });
          setRefresh(!refresh);
        }}
      />
    </div>
  );
}

export default App;
