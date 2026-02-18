/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { GitHubUser, GitHubRepo } from "@/types/github";
import SearchBar from "@/components/SearchBar";
import UserCard from "@/components/UserCard";
import RepoList from "@/components/RepoList";

export default function Home() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async (username: string) => {
    try {
      setLoading(true);
      setError("");

      const userRes = await fetch(`https://api.github.com/users/${username}`);
      if (!userRes.ok) throw new Error("User not found");

      const userData: GitHubUser = await userRes.json();

      const repoRes = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=5`,
      );
      const repoData: GitHubRepo[] = await repoRes.json();

      setUser(userData);
      setRepos(repoData);
    } catch (err: any) {
      setError(err.message);
      setUser(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900/20 to-slate-900 text-white flex items-center justify-center p-8">
      <div className="w-full max-w-2xl bg-slate-800/50 backdrop-blur-md border border-slate-700/50 p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-8 bg-linear-to-r from-slate-200 via-white to-slate-300 bg-clip-text text-transparent">
          GitHub User Finder
        </h1>

        <SearchBar onSearch={fetchUser} />

        {loading && (
          <div className="flex items-center justify-center mt-8 py-4">
            <div className="w-8 h-8 border-2 border-slate-400/30 border-t-white rounded-full animate-spin mr-3" />
            <span className="text-slate-300">Loading...</span>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-200 p-4 rounded-xl mt-6 text-center font-medium">
            {error}
          </div>
        )}

        {user && <UserCard user={user} />}
        {repos.length > 0 && <RepoList repos={repos} />}
      </div>
    </main>
  );
}
