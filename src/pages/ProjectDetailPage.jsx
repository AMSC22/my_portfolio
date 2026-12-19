import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/projects';

export default function ProjectDetailPage({ lang }) {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-slate-300">
          {lang === 'fr' ? 'Projet introuvable.' : 'Project not found.'}
        </p>
        <Link to="/" className="mt-4 inline-flex items-center gap-2 text-emerald-400">
          <ArrowLeft className="h-4 w-4" />
          {lang === 'fr' ? 'Retour à l’accueil' : 'Back home'}
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 hover:text-emerald-400"
      >
        <ArrowLeft className="h-4 w-4" />
        {lang === 'fr' ? 'Retour au portfolio' : 'Back to portfolio'}
      </Link>

      <header className="space-y-3 border-b border-slate-800 pb-6">
        <span className="font-mono text-xs uppercase text-emerald-400">{project.category}</span>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          {lang === 'fr' ? project.titleFr : project.titleEn}
        </h1>
        <p className="text-base text-slate-300">
          {lang === 'fr' ? project.taglineFr : project.taglineEn}
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      <section className="grid gap-5">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="font-mono text-xs text-amber-400">
            {lang === 'fr' ? '// CONTEXTE & PROBLÈME' : '// CONTEXT & PROBLEM'}
          </h2>
          <p className="mt-2 text-slate-200 leading-relaxed">
            {lang === 'fr' ? project.problemFr : project.problemEn}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="font-mono text-xs text-emerald-400">
            {lang === 'fr' ? '// ARCHITECTURE TECHNIQUE' : '// TECHNICAL ARCHITECTURE'}
          </h2>
          <p className="mt-2 text-slate-200 leading-relaxed">
            {lang === 'fr' ? project.architectureFr : project.architectureEn}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="font-mono text-xs text-cyan-400">
            {lang === 'fr' ? '// RÉSULTATS & APPRENTISSAGES' : '// OUTCOMES & TAKEAWAYS'}
          </h2>
          <p className="mt-2 text-slate-200 leading-relaxed">
            {lang === 'fr' ? project.metricsFr : project.metricsEn}
          </p>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            {lang === 'fr' ? project.learningsFr : project.learningsEn}
          </p>
        </div>
      </section>

      <div className="pt-2">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-400 transition"
        >
          {lang === 'fr' ? 'Voir sur GitHub' : 'View on GitHub'}
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </main>
  );
}
