import { useState, useEffect } from 'react';
import type { GitHubRepo } from '../types';
import { sanitizeUrl, sanitizeInput } from '../utils/security';

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 101,
    name: 'Mosh_Automation',
    description: 'Full-stack automation platform for water-level monitoring and motor automation with client/admin portals, Razorpay, and PDF invoicing.',
    html_url: 'https://github.com/ponmanivasahan/Mosh_Automation',
    homepage: 'https://moshautomation.com',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: new Date().toISOString(),
    topics: ['react', 'nodejs', 'mysql', 'automation', 'razorpay'],
  },
  {
    id: 102,
    name: 'portfolio_frontend',
    description: 'Modern, recruiter-ready developer portfolio built with React 19, TypeScript, Vite, Tailwind CSS, and Framer Motion.',
    html_url: 'https://github.com/ponmanivasahan/portfolio_frontend',
    homepage: 'https://ponmanivasahan.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: new Date().toISOString(),
    topics: ['react', 'typescript', 'tailwind', 'framer-motion'],
  },
  {
    id: 103,
    name: 'codefolio',
    description: 'A developer identity and portfolio showcase platform highlighting verifiable projects, code repositories, and technical skills.',
    html_url: 'https://github.com/ponmanivasahan/codefolio',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: new Date().toISOString(),
    topics: ['react', 'portfolio', 'developer-tools'],
  },
  {
    id: 104,
    name: 'tts_frontend',
    description: 'Frontend telemetry and voice synthesis interaction dashboard for the AI Telecaller project.',
    html_url: 'https://github.com/ponmanivasahan/tts_frontend',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: new Date().toISOString(),
    topics: ['react', 'tts', 'audio-stream', 'dashboard'],
  },
  {
    id: 105,
    name: 'tts_backend',
    description: 'Backend queue processor and speech model invocation API for automated voice calling and text-to-speech rendering.',
    html_url: 'https://github.com/ponmanivasahan/tts_backend',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: new Date().toISOString(),
    topics: ['nodejs', 'express', 'speech-synthesis', 'rest-api'],
  },
  {
    id: 106,
    name: 'Game_Hub',
    description: 'Interactive gaming hub web platform built with responsive modern UI and interactive state controls.',
    html_url: 'https://github.com/ponmanivasahan/Game_Hub',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: new Date().toISOString(),
    topics: ['javascript', 'frontend', 'games'],
  },
];

export function useGitHub(username: string = 'ponmanivasahan') {
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [repoCount, setRepoCount] = useState<number>(31);

  useEffect(() => {
    let isMounted = true;

    async function fetchGitHubData() {
      setLoading(true);
      setError(null);

      try {
        // Fetch user data for true public repo count
        const userPromise = fetch(`https://api.github.com/users/${username}`, {
          headers: { Accept: 'application/vnd.github.v3+json' },
        }).then((res) => (res.ok ? res.json() : null));

        // Fetch repositories sorted by recently updated
        const reposPromise = fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`,
          { headers: { Accept: 'application/vnd.github.v3+json' } }
        ).then((res) => {
          if (!res.ok) {
            throw new Error(`GitHub API returned status ${res.status}`);
          }
          return res.json();
        });

        const [userData, reposData] = await Promise.allSettled([userPromise, reposPromise]);

        if (!isMounted) return;

        if (userData.status === 'fulfilled' && userData.value?.public_repos) {
          setRepoCount(userData.value.public_repos);
        }

        if (reposData.status === 'fulfilled' && Array.isArray(reposData.value)) {
          const formatted = reposData.value.map((repo: any) => ({
            id: Number(repo.id) || Math.floor(Math.random() * 100000),
            name: sanitizeInput(String(repo.name || 'Untitled Project')),
            description: repo.description ? sanitizeInput(String(repo.description)) : null,
            html_url: sanitizeUrl(repo.html_url) || `https://github.com/${username}/${repo.name}`,
            homepage: repo.homepage ? sanitizeUrl(repo.homepage) : null,
            language: repo.language ? sanitizeInput(String(repo.language)) : null,
            stargazers_count: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
            forks_count: typeof repo.forks_count === 'number' ? repo.forks_count : 0,
            updated_at: typeof repo.updated_at === 'string' ? repo.updated_at : new Date().toISOString(),
            topics: Array.isArray(repo.topics)
              ? repo.topics.map((t: string) => sanitizeInput(String(t))).filter(Boolean)
              : [],
          }));
          setRepos(formatted.length > 0 ? formatted : FALLBACK_REPOS);
        } else {
          setRepos(FALLBACK_REPOS);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err?.message || 'Unable to connect to GitHub API');
          setRepos(FALLBACK_REPOS);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchGitHubData();

    return () => {
      isMounted = false;
    };
  }, [username]);

  return { repos, loading, error, repoCount };
}
