"use client";

import { useEffect, useState } from "react";
import api from "../utils/api";
import NewsCard from "../components/NewsCard";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";

export default function Home() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("date_desc");
  const [page, setPage] = useState(1);
  const [limit] = useState(12);
  const [pagination, setPagination] = useState({});

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await api.get("/news", {
        params: {
          page,
          limit,
          search,
          sort,
        },
      });
      setNews(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Failed to fetch news", error);
    } finally {
      setLoading(false);
    }
  };

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1); // Reset to page 1 on new search
      fetchNews();
    }, 500);
    return () => clearTimeout(timer);
  }, [search, sort]);

  // Fetch on page change (skip debounce if just paging)
  useEffect(() => {
    fetchNews();
  }, [page]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-blue-950 text-white p-6 md:p-12 font-sans selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4 tracking-tight">
            Gaza Aid Updates
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Latest updates on humanitarian aid in Gaza, sourced directly from Motqdmon.
          </p>
        </div>

        {/* Controls */}
        <SearchBar 
            search={search} 
            setSearch={setSearch} 
            sort={sort} 
            setSort={setSort} 
        />

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-56 bg-white/5 rounded-2xl border border-white/5"></div>
            ))}
          </div>
        ) : news.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {news.map((item) => (
              <NewsCard key={item._id} news={item} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-20 bg-white/5 rounded-3xl border border-white/10">
            <h3 className="text-xl font-semibold mb-2">No updates found</h3>
            <p>Try adjusting your search filters.</p>
          </div>
        )}

        {/* Pagination */}
        <Pagination 
            currentPage={pagination.currentPage} 
            totalPages={pagination.totalPages} 
            onPageChange={setPage} 
        />
        
        <footer className="mt-20 text-center text-gray-500 text-sm border-t border-white/10 pt-8">
            <p>© {new Date().getFullYear()} Aid Tracker. Data sourced from Motqdmon.com</p>
        </footer>
      </div>
    </main>
  );
}
