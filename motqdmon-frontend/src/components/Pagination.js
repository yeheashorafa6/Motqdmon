"use client";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-4 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`p-3 rounded-xl transition-all ${
          currentPage === 1
            ? "bg-white/5 text-gray-600 cursor-not-allowed"
            : "bg-white/10 text-white hover:bg-blue-600 shadow-lg hover:shadow-blue-500/30"
        }`}
      >
        <FaChevronLeft />
      </button>

      <div className="flex items-center gap-2">
        <span className="text-gray-400 font-medium">Page</span>
        <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-bold text-xl">
          {currentPage}
        </span>
        <span className="text-gray-500">of</span>
        <span className="text-gray-400 font-medium">{totalPages}</span>
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`p-3 rounded-xl transition-all ${
          currentPage === totalPages
            ? "bg-white/5 text-gray-600 cursor-not-allowed"
            : "bg-white/10 text-white hover:bg-blue-600 shadow-lg hover:shadow-blue-500/30"
        }`}
      >
        <FaChevronRight />
      </button>
    </div>
  );
}
