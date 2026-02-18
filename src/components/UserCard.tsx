import { GitHubUser } from "@/types/github";
import Image from "next/image";

interface Props {
  user: GitHubUser;
}

export default function UserCard({ user }: Props) {
  console.log("image: ", user.avatar_url);
  return (
    <div className="mt-8 bg-slate-800/60 backdrop-blur-md border border-slate-700/50 p-8 rounded-2xl shadow-xl text-center group hover:shadow-2xl hover:shadow-slate-500/20 transition-all duration-500">
      {/* Profile Image */}
      <div className="relative w-28 h-28 mx-auto mb-6 group-hover:scale-105 transition-transform duration-300">
        <Image
          src={user.avatar_url}
          alt={user.login}
          fill
          sizes="112px"
          className="rounded-full border-4 border-green-400/50 object-cover shadow-2xl hover:border-green-300/70 transition-all duration-300"
        />
      </div>

      {/* Name & Bio */}
      <h2 className="text-2xl md:text-3xl font-black mb-2 bg-linear-to-r from-slate-200 via-white to-slate-300 bg-clip-text text-transparent">
        {user.name || user.login}
      </h2>

      {user.bio && (
        <p className="text-slate-300/90 mb-8 text-sm leading-relaxed max-w-md mx-auto px-4">
          {user.bio}
        </p>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-6 p-4">
        <div className="group-hover:scale-105 transition-transform duration-300">
          <p className="text-2xl font-black text-slate-200">
            {user.followers.toLocaleString()}
          </p>
          <p className="text-slate-400 text-sm font-medium mt-1">Followers</p>
        </div>
        <div className="group-hover:scale-105 transition-transform duration-300">
          <p className="text-2xl font-black text-slate-200">
            {user.following.toLocaleString()}
          </p>
          <p className="text-slate-400 text-sm font-medium mt-1">Following</p>
        </div>
        <div>
          <p className="text-xl font-bold text-slate-300 truncate">
            {user.login}
          </p>
          <p className="text-slate-500 text-xs mt-1 font-medium">Username</p>
        </div>
      </div>
    </div>
  );
}
