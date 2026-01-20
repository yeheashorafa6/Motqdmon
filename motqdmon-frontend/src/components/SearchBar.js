"use client";

import { FaSearch, FaFilter } from "react-icons/fa";

export default function SearchBar({ search, setSearch, sort, setSort }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm shadow-lg">
      <div className="flex-1 flex gap-2">
        <div className="relative flex-1">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search news..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/20 text-white placeholder-gray-400 pl-11 pr-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all font-medium"
          />
        </div>
        <input
          type="date"
          value={
            !isNaN(Date.parse(search)) && search.includes("-") ? search : ""
          }
          onChange={(e) => setSearch(e.target.value)}
          className="bg-black/20 text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-xl border border-red-500/20 transition-colors text-sm font-semibold"
          >
            Clear
          </button>
        )}
      </div>

      <div className="relative w-full md:w-48">
        <FaFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full bg-black/20 text-gray-200 pl-11 pr-8 py-3 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none cursor-pointer hover:bg-black/30 transition-colors"
        >
          <option value="date_desc" className="bg-gray-800 text-gray-200">
            Newest First
          </option>
          <option value="date_asc" className="bg-gray-800 text-gray-200">
            Oldest First
          </option>
        </select>
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400 text-xs">
          ▼
        </div>
      </div>
    </div>
  );
}
