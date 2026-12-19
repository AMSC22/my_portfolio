import { Link } from 'react-router-dom';
import { X, ArrowUpRight, ExternalLink } from 'lucide-react';

export default function QuickPreviewDrawer({ project, lang, onClose }) {
  if (!project) return null;

  const title = lang === 'fr' ? project.titleFr : project.titleEn;
  const tagline = lang === 'fr' ? project.taglineFr : project.taglineEn;
  const problem = lang === 'fr' ? project.problemFr : project.problemEn;
  const architecture = lang === 'fr' ? project.architectureFr : project.architectureEn;
  const metrics = lang === 'fr' ? project.metricsFr : project.metricsEn;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm" onClick={onClose}>
      <aside
        className="flex h-full w-full max-w-lg flex-col justify-between border-l border-slate-800 bg-slate-900 p-6 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                {project.category}
              </span>
              <h3 className="mt-1 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm text-slate-400">{tagline}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-700/80 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 space-y-4 text-sm">
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="font-mono text-xs text-amber-400">
                {lang === 'fr' ? '// PROBLÈME' : '// PROBLEM'}
              </div>
              <p className="mt-1.5 text-slate-300">{problem}</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="font-mono text-xs text-emerald-400">
                {lang === 'fr' ? '// ARCHITECTURE' : '// ARCHITECTURE'}
              </div>
              <p className="mt-1.5 text-slate-300">{architecture}</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="font-mono text-xs text-cyan-400">
                {lang === 'fr' ? '// IMPACT' : '// IMPACT'}
              </div>
              <p className="mt-1.5 text-slate-300">{metrics}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-800 pt-4 sm:flex-row">
          <Link
            to={`/projects/${project.slug}`}
            onClick={onClose}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-400 transition"
          >
            {lang === 'fr' ? 'Ouvrir l’étude complète' : 'Open full case study'}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-200 hover:border-slate-500 transition"
          >
            GitHub
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </aside>
    </div>
  );
}
