import React, { useState, useEffect } from "react";

// Mock data (in real case, fetched once from backend)
const data = Array.from({ length: 50 }, (_, i) => `Item ${i+1}`);

export default function ClientPagination() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Slice the data to show only current page
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = data.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <div className="p-4">
      <h1 className="text-xl mb-2">Client-Side Pagination</h1>

      <ul>
        {currentItems.map(item => (
          <li key={item} className="border p-2 mb-1">{item}</li>
        ))}
      </ul>

      {/* Pagination Controls */}
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => setCurrentPage(prev => Math.max(prev-1, 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 border rounded"
        >
          Prev
        </button>

        <span>Page {currentPage} of {totalPages}</span>

        <button
          onClick={() => setCurrentPage(prev => Math.min(prev+1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
