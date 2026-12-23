import { Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Footer({ lang }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-slate-600 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-0.5">
          <p className="font-medium text-slate-800 dark:text-slate-200">
            {PROFILE.name}
          </p>
          <p>
            {lang === 'fr'
              ? 'Développement web, APIs Python & intégration · Cameroun & télétravail'
              : 'Web development, Python APIs & integration · Cameroon & remote'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition"
          >
            LinkedIn
          </a>
          <a
            href="#contact"
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition"
          >
            {lang === 'fr' ? 'Contact' : 'Contact'}
          </a>
          <span className="text-slate-400 dark:text-slate-600">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
