export interface GitHubUser {
  login: string;
  avatar_url: string;
  name: string;
  bio: string;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  updated_at: string | number | Date;
  id: number;
  name: string;
  html_url: string;
  stargazers_count: number;
  language: string;
}
