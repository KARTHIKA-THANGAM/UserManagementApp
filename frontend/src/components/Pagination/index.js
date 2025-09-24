import React from "react";
import "./index.css";

const Pagination = ({ page, total, limit, onPageChange, onLimitChange }) => {
  return (
    <div className="pagination">
      <select value={limit} onChange={(e) => onLimitChange(Number(e.target.value))}>
        {[10, 25, 50, 100].map((l) => <option key={l} value={l}>{l}</option>)}
      </select>
      <button disabled={page === 1} onClick={() => onPageChange(page - 1)}>Prev</button>
      <span>Page {page}</span>
      <button disabled={page * limit >= total} onClick={() => onPageChange(page + 1)}>Next</button>
    </div>
  );
};

export default Pagination;
