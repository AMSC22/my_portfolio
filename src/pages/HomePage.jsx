import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Github,
  Linkedin,
  Terminal,
  ArrowRight,
  Eye,
  Check,
  Copy,
  Send,
  MessageCircle,
} from 'lucide-react';
import { useGithubRepoLinks } from '../hooks/useGithubRepoLinks';
import { PROFILE } from '../data/profile';
import { CATEGORIES, PROJECTS } from '../data/projects';
import QuickPreviewDrawer from '../components/QuickPreviewDrawer';
import GithubRepos from '../components/GithubRepos';

export default function HomePage({ lang }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', text: '' });
  const [isSending, setIsSending] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const { findRepoUrl } = useGithubRepoLinks();

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setFormStatus({ type: '', text: '' });

    try {
      const response = await fetch('https://formspree.io/f/xjkkpwly', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject || `Contact portfolio — ${form.name}`,
          message: form.message,
        }),
      });

      if (response.ok) {
        setFormStatus({
          type: 'success',
          text:
            lang === 'fr'
              ? 'Message envoyé avec succès !'
              : 'Message sent successfully!',
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormStatus({
          type: 'error',
          text:
            lang === 'fr'
              ? "Une erreur s'est produite lors de l'envoi."
              : 'An error occurred while sending.',
        });
      }
    } catch {
      setFormStatus({
        type: 'error',
        text:
          lang === 'fr'
            ? "Impossible d'envoyer le message pour le moment."
            : 'Unable to send the message right now.',
      });
    } finally {
      setIsSending(false);
      setTimeout(() => setFormStatus({ type: '', text: '' }), 5000);
    }
  };

  const whatsappNumber = PROFILE.whatsapp || '237600000000';
  const whatsappText = encodeURIComponent(
    lang === 'fr'
      ? 'Bonjour Cédric, je vous contacte depuis votre portfolio.'
      : 'Hello Cedric, I am reaching out from your portfolio.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 space-y-20">
      {/* Hero */}
      <section className="relative grid gap-10 lg:grid-cols-12 lg:items-center animate-fade-up">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            {lang === 'fr' ? PROFILE.availability.fr : PROFILE.availability.en}
          </div>

          <p className="font-mono text-sm text-slate-500 dark:text-slate-400">
            {PROFILE.name} — {lang === 'fr' ? PROFILE.role.fr : PROFILE.role.en}
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {lang === 'fr' ? PROFILE.headline.fr : PROFILE.headline.en}
          </h1>

          <p className="max-w-2xl text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {lang === 'fr' ? PROFILE.subheadline.fr : PROFILE.subheadline.en}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-400 hover:-translate-y-0.5 shadow-lg shadow-emerald-500/20 transition"
            >
              {lang === 'fr' ? 'Explorer les projets' : 'Explore projects'}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-slate-200 hover:border-emerald-500/60 transition"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-slate-800 dark:text-slate-200 hover:border-emerald-500/60 transition"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Photo + Terminal Card */}
        <div className="lg:col-span-5 flex flex-col items-center gap-5">
          <div className="relative animate-float">
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-emerald-500 via-cyan-400 to-emerald-500 opacity-35 blur-lg" />
            <div className="relative h-56 w-56 sm:h-64 sm:w-64 overflow-hidden rounded-3xl border-2 border-emerald-500/40 bg-slate-200 dark:bg-slate-900 shadow-2xl">
              {!imgError ? (
                <img
                  src="/images/profile.jpg"
                  alt={PROFILE.name}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center font-mono text-emerald-500">
                  <span className="text-4xl font-bold">AC</span>
                  <span className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                    public/images/profile.jpg
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-4 font-mono text-xs text-slate-600 dark:text-slate-300 space-y-2 backdrop-blur">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 border-b border-slate-200 dark:border-slate-800 pb-2">
              <Terminal className="h-4 w-4" />
              <span>~/profile.json</span>
            </div>
            <p><span className="text-slate-400 dark:text-slate-500">location:</span> {lang === 'fr' ? PROFILE.location.fr : PROFILE.location.en}</p>
            <p><span className="text-slate-400 dark:text-slate-500">focus:</span> APIs · Data · SOC · IoT</p>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {PROFILE.stats.map((stat) => (
          <div
            key={stat.labelFr}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/50 p-4 hover:-translate-y-1 hover:border-emerald-500/40 transition duration-300"
          >
            <div className="font-mono text-2xl font-semibold text-emerald-600 dark:text-emerald-400">{stat.value}</div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{lang === 'fr' ? stat.labelFr : stat.labelEn}</div>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section id="skills" className="space-y-6">
        <div>
          <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">// 01. STACK</span>
          <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
            {lang === 'fr' ? 'Compétences clés' : 'Core capabilities'}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PROFILE.skills.map((group) => (
            <div
              key={group.categoryFr}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/40 p-5 hover:border-emerald-500/40 transition"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {lang === 'fr' ? group.categoryFr : group.categoryEn}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">// 02. CASE STUDIES</span>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
              {lang === 'fr' ? 'Projets sélectionnés' : 'Selected projects'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  activeCategory === cat.id
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50'
                }`}
              >
                {lang === 'fr' ? cat.fr : cat.en}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => {
        const resolvedRepoUrl =
          project.repoUrl || findRepoUrl(project.repoKeywords || []);

        return (
          <article
            key={project.slug}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/50 p-5 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-emerald-500/10 hover:border-emerald-500/50 transition duration-300"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase text-emerald-600 dark:text-emerald-400">
                  {project.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-700 px-2 py-1 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {lang === 'fr' ? 'Aperçu' : 'Preview'}
                </button>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                {lang === 'fr' ? project.titleFr : project.titleEn}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {lang === 'fr' ? project.taglineFr : project.taglineEn}
              </p>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-slate-100 dark:bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500"
                >
                  {lang === 'fr' ? 'Lire l’étude complète' : 'Read full case study'}
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                </Link>

                {resolvedRepoUrl ? (
                  <a
                    href={resolvedRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-emerald-500 underline"
                  >
                    GitHub →
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                    {lang === 'fr'
                      ? project.sourceStatus?.fr
                      : project.sourceStatus?.en}
                  </span>
                )}
              </div>
            </div>
          </article>
        );
        })}

        </div>

        {/* GitHub Live Sync */}
        <GithubRepos lang={lang} />

      </section>

      {/* Experience */}
      <section id="experience" className="space-y-6">
        <div>
          <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">// 03. TIMELINE</span>
          <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
            {lang === 'fr' ? 'Expériences & certifications' : 'Experience & training'}
          </h2>
        </div>

        <div className="space-y-4">
          {PROFILE.experiences.map((exp) => (
            <div
              key={exp.titleFr}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/40 p-5 hover:border-emerald-500/40 transition"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {lang === 'fr' ? exp.titleFr : exp.titleEn}
                </h3>
                <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">{exp.period}</span>
              </div>
              <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">{exp.org}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {lang === 'fr' ? exp.summaryFr : exp.summaryEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form + WhatsApp */}
      <section
        id="contact"
        className="grid gap-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/60 p-6 sm:p-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-5 space-y-4">
          <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">// 04. CONTACT</span>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            {lang === 'fr' ? 'Discutons de votre projet' : 'Let’s discuss your project'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {lang === 'fr'
              ? 'Disponible pour des missions freelance, un emploi ou un stage rémunéré en remote ou à Douala.'
              : 'Available for freelance engagements, full-time roles, or paid internships remotely or in Douala.'}
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-400 transition"
            >
              <MessageCircle className="h-4 w-4" />
              {lang === 'fr' ? 'Écrire sur WhatsApp' : 'Chat on WhatsApp'}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm text-slate-800 dark:text-slate-200 hover:border-emerald-500/50 transition"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              {copied ? (lang === 'fr' ? 'Email copié' : 'Email copied') : PROFILE.email}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder={lang === 'fr' ? 'Votre nom *' : 'Your name *'}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-emerald-500 focus:outline-none"
            />
            <input
              type="email"
              required
              placeholder={lang === 'fr' ? 'Votre email *' : 'Your email *'}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <input
            type="text"
            placeholder={lang === 'fr' ? 'Sujet' : 'Subject'}
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-emerald-500 focus:outline-none"
          />
          <textarea
            required
            rows={4}
            placeholder={lang === 'fr' ? 'Votre message *' : 'Your message *'}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-emerald-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isSending}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-medium text-white dark:text-slate-950 hover:opacity-90 disabled:opacity-60 transition"
          >
            <Send className="h-4 w-4" />
            {isSending
              ? lang === 'fr'
                ? 'Envoi en cours...'
                : 'Sending...'
              : lang === 'fr'
              ? 'Envoyer le message'
              : 'Send message'}
          </button>

          {formStatus.text && (
            <p
              className={`text-sm font-medium ${
                formStatus.type === 'success' ? 'text-emerald-500' : 'text-red-500'
              }`}
            >
              {formStatus.text}
            </p>
          )}

        </form>
      </section>

      <QuickPreviewDrawer
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
