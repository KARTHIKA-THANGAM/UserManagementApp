import React, { useState } from "react";
import "./index.css";

const FilterPopup = ({ onFilter }) => {
  const [filter, setFilter] = useState({ firstName: "", lastName: "", email: "", department: "" });

  const handleChange = (e) => setFilter({ ...filter, [e.target.name]: e.target.value });

  const handleApply = () => onFilter(filter);

  return (
    <div className="filter-popup">
      <input name="firstName" placeholder="First Name" value={filter.firstName} onChange={handleChange} />
      <input name="lastName" placeholder="Last Name" value={filter.lastName} onChange={handleChange} />
      <input name="email" placeholder="Email" value={filter.email} onChange={handleChange} />
      <input name="department" placeholder="Department" value={filter.department} onChange={handleChange} />
      <button onClick={handleApply}>Apply Filter</button>
    </div>
  );
};

export default FilterPopup;
