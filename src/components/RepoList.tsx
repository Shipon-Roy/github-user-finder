import { GitHubRepo } from "@/types/github";

interface Props {
  repos: GitHubRepo[];
}

export default function RepoList({ repos }: Props) {
  return (
    <div className="mt-8">
      <h3 className="text-2xl font-black mb-6 text-center bg-linear-to-r from-slate-200 via-white to-slate-300 bg-clip-text text-transparent">
        Top Repositories
      </h3>

      <div className="space-y-4">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-slate-800/70 backdrop-blur-sm border border-slate-700/50 p-6 rounded-2xl hover:bg-slate-700/80 hover:border-slate-600/50 hover:shadow-xl hover:shadow-slate-500/20 hover:-translate-y-1 transition-all duration-300 group"
          >
            {/* Repo Name */}
            <h4 className="text-lg font-bold text-slate-100 group-hover:text-white mb-3 truncate">
              {repo.name}
            </h4>

            {/* Stats */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4 text-slate-400 group-hover:text-slate-300">
                <span className="flex items-center">
                  <span className="w-4 h-4 bg-yellow-400 rounded-sm mr-2 opacity-80" />
                  ⭐ {repo.stargazers_count.toLocaleString()}
                </span>
                {repo.language && (
                  <span className="flex items-center">
                    <span className="w-3 h-3 rounded-full bg-blue-400 mr-1 opacity-80" />
                    {repo.language}
                  </span>
                )}
              </div>

              <span className="text-xs text-slate-500 font-medium">
                {new Date(repo.updated_at).toLocaleDateString()}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
