"use client";

import { useState } from "react";

interface Props {
  onSearch: (username: string) => void;
}

export default function SearchBar({ onSearch }: Props) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return;
    onSearch(username);
    setUsername("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
      <input
        className="flex-1 px-5 py-3 bg-slate-800/70 backdrop-blur-sm border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400/50 focus:border-slate-400/70 transition-all duration-300 shadow-lg hover:shadow-xl hover:border-slate-500/50"
        type="text"
        placeholder="Enter GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button
        className="px-6 py-3 bg-linear-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 text-white font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] border border-slate-600/50 backdrop-blur-sm"
        type="submit"
      >
        Search
      </button>
    </form>
  );
}
