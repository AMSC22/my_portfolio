import { useEffect, useState } from 'react';
import { Github, Star, ExternalLink, RefreshCw, Globe } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function GithubRepos({ lang, onReposLoaded }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchRepos() {
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=100`
        );
        if (!res.ok) throw new Error('GitHub API error');
        const data = await res.json();

        const filtered = data
          .filter((repo) => !repo.fork)
          .map((repo) => ({
            id: repo.id,
            name: repo.name,
            html_url: repo.html_url,
            homepage: repo.homepage || null,
            description: repo.description,
            language: repo.language,
            stargazers_count: repo.stargazers_count,
          }));

        if (isMounted) {
          setRepos(filtered);
          setError('');
          if (typeof onReposLoaded === 'function') {
            onReposLoaded(filtered);
          }
        }
      } catch {
        if (isMounted) {
          setError(
            lang === 'fr'
              ? 'Impossible de charger les dépôts GitHub pour le moment.'
              : 'Unable to load GitHub repositories right now.'
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchRepos();
    return () => {
      isMounted = false;
    };
  }, [lang, onReposLoaded]);

  return (
    <section id="github" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
            // 02b. GITHUB LIVE SYNC
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
            {lang === 'fr' ? 'Derniers dépôts GitHub' : 'Latest GitHub repositories'}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {lang === 'fr'
              ? 'Synchronisation automatique avec mon compte GitHub.'
              : 'Automatically synced with my GitHub account.'}
          </p>
        </div>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 hover:border-emerald-500/60 transition"
        >
          <Github className="h-4 w-4" />
          github.com/{PROFILE.handle}
        </a>
      </div>

      {loading && (
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/40 p-5 text-sm text-slate-500 dark:text-slate-400">
          <RefreshCw className="h-4 w-4 animate-spin text-emerald-500" />
          {lang === 'fr' ? 'Chargement des dépôts...' : 'Loading repositories...'}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-300">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repos.slice(0, 6).map((repo) => (
            <div
              key={repo.id}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/50 p-4 hover:-translate-y-1 hover:border-emerald-500/50 transition"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-sm font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition truncate"
                  >
                    {repo.name}
                  </a>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-emerald-500" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                  {repo.description ||
                    (lang === 'fr'
                      ? 'Aucune description renseignée.'
                      : 'No description provided.')}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <span>{repo.language || 'Code'}</span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3 text-amber-400" />
                    {repo.stargazers_count}
                  </span>
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      <Globe className="h-3 w-3" />
                      {lang === 'fr' ? 'Démo' : 'Demo'}
                    </a>
                  )}
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    {lang === 'fr' ? 'Code →' : 'Code →'}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
