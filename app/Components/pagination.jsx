"use client"
import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <div className="flex justify-center mt-6">
      <button
        className={`px-4 py-2 mx-1 rounded-full ${
          currentPage === 1 ? "bg-[#e74c3c] cursor-not-allowed" : "bg-[#212f3c] text-white"
        }`}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Prev
      </button>
      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          className={`px-4 py-2 mx-1 rounded-full ${
            currentPage === index + 1 ? "bg-[#212f3c] text-white" : "bg-gray-300"
          }`}
          onClick={() => onPageChange(index + 1)}
        >
          {index + 1}
        </button>
      ))}
      <button
        className={`px-4 py-2 mx-1 rounded-full ${
          currentPage === totalPages ? "bg-gray-400 cursor-not-allowed" : "bg-[hsl(160,80%,48%)] text-[#000]"
        }`}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
