"use client";

import { useState } from "react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { FaHeart, FaRegHeart, FaExternalLinkAlt } from "react-icons/fa";
import api from "../utils/api";

export default function NewsCard({ news }) {
  const [likes, setLikes] = useState(news.likes);
  const [liked, setLiked] = useState(false);
  const [loadingLike, setLoadingLike] = useState(false);

  const handleLike = async () => {
    if (liked || loadingLike) return;
    setLoadingLike(true);
    try {
      // Optimistic update
      setLikes((prev) => prev + 1);
      setLiked(true);
      
      await api.post(`/news/${news._id}/like`);
    } catch (error) {
      console.error("Failed to like", error);
      setLikes((prev) => prev - 1); // Revert
      setLiked(false);
    } finally {
      setLoadingLike(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl p-6 flex flex-col justify-between h-56 group hover:shadow-2xl transition-all duration-300 dark:bg-gray-900/40"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
      
      <div>
        <div className="flex justify-between items-start mb-3">
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
            {format(new Date(news.date), "MMM d, yyyy")}
          </span>
          <a
            href={news.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FaExternalLinkAlt size={14} />
          </a>
        </div>
        
        <h3 className="text-lg font-bold text-gray-100 line-clamp-3 leading-snug group-hover:text-blue-300 transition-colors">
          {news.title}
        </h3>
      </div>

      <div className="flex items-center justify-between mt-4 border-t border-white/10 pt-4">
        <button
          onClick={handleLike}
          disabled={liked}
          className={`flex items-center gap-2 text-sm font-medium transition-colors ${
            liked ? "text-red-500" : "text-gray-400 hover:text-red-400"
          }`}
        >
          {liked ? <FaHeart className="animate-bounce" /> : <FaRegHeart />}
          <span>{likes}</span>
        </button>
        
        <a 
          href={news.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm text-blue-400 hover:text-blue-300 font-medium"
        >
          Read More →
        </a>
      </div>
    </motion.div>
  );
}
