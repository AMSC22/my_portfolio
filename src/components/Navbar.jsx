import { Link } from 'react-router-dom';
import { ShieldCheck, Globe, Sun, Moon } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Navbar({ lang, setLang, theme, toggleTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span>{PROFILE.handle}.dev</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate-600 dark:text-slate-300 md:flex">
          <a href="/#skills" className="hover:text-emerald-500 transition">
            {lang === 'fr' ? 'Compétences' : 'Skills'}
          </a>
          <a href="/#projects" className="hover:text-emerald-500 transition">
            {lang === 'fr' ? 'Projets' : 'Projects'}
          </a>
          <a href="/#experience" className="hover:text-emerald-500 transition">
            {lang === 'fr' ? 'Parcours' : 'Experience'}
          </a>
          <a href="/#contact" className="hover:text-emerald-500 transition">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-amber-300 hover:border-emerald-500/60 transition"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4 text-slate-700" />}
          </button>

          <button
            type="button"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-800 dark:text-slate-200 hover:border-emerald-500/50 transition"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
            {lang.toUpperCase()}
          </button>
        </div>
      </div>
    </header>
  );
}
