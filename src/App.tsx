import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import {
  COLLEAGUE_NOTES,
  EDUCATION,
  IMPACT_HIGHLIGHTS,
  PROFILE,
  ROLES,
  SKILL_GROUPS,
  WORK_ITEMS,
  type WorkItem,
} from './data/portfolio';
import { ProjectDrawer } from './components/ProjectDrawer';

export default function App() {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Clipboard fallback ignored if blocked
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Clean Executive Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-slate-950 transition hover:text-blue-700"
          >
            {PROFILE.name}
          </a>

          <nav aria-label="Primary navigation" className="flex items-center gap-5 text-sm text-slate-600 sm:gap-6">
            <a href="#experience" className="transition hover:text-slate-950">
              Experience
            </a>
            <a href="#projects" className="transition hover:text-slate-950">
              Systems
            </a>
            <a href="#skills" className="hidden transition hover:text-slate-950 sm:inline">
              Skills
            </a>
            <a href="#contact" className="transition hover:text-slate-950">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* HERO — Instant Paint, Executive Clarity, Role Availability Upfront */}
        <section className="pb-12 pt-10 sm:pb-14 sm:pt-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-900">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-slate-700 sm:text-xl">
            {PROFILE.headline}
          </p>

          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
            {PROFILE.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </a>
          </div>

          <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5" />
            <span>{PROFILE.location} · M.S. Computer Science, USC</span>
          </div>

          {/* Anchored Impact Summary */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-3">
            {IMPACT_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4"
              >
                <div className="text-2xl font-semibold tracking-tight text-slate-950">
                  {item.value}
                </div>
                <div className="mt-1 text-sm font-medium text-slate-900">{item.title}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION — Fully Scannable Vertical Timeline (No Hidden Accordions) */}
        <section id="experience" className="scroll-mt-20 border-t border-slate-200 py-12">
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">Experience</h2>
            <span className="text-xs text-slate-500">
              Release Engineering · Operational AI · Full-Stack Platforms
            </span>
          </div>

          <div className="space-y-10">
            {ROLES.map((role) => (
              <article
                key={role.id}
                className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-3">
                  <div className="font-mono text-xs font-medium text-slate-700">{role.period}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{role.location}</div>
                </div>

                <div className="sm:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-slate-950">{role.role}</h3>
                      <div className="text-sm font-medium text-blue-800">{role.company}</div>
                    </div>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-700">
                      {role.impact}
                    </span>
                  </div>

                  <ul className="mt-3.5 space-y-2">
                    {role.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {role.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Education */}
          <div className="mt-12 border-t border-slate-200/80 pt-8">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
              Education
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.school}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="text-sm font-semibold text-slate-950">{edu.school}</div>
                    <span className="shrink-0 font-mono text-xs text-slate-500">{edu.period}</span>
                  </div>
                  <div className="mt-1 text-sm text-slate-600">{edu.degree}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{edu.location}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SELECTED SYSTEMS & PROJECTS — Clear Upfront Proof + Optional Detail Drawer */}
        <section id="projects" className="scroll-mt-20 border-t border-slate-200 py-12">
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">
              Selected Systems &amp; Projects
            </h2>
            <span className="text-xs text-slate-500">
              Click any system for full engineering highlights
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {WORK_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
                    <span>{item.category}</span>
                    <span>{item.year}</span>
                  </div>

                  <h3 className="mt-2 text-base font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>

                  <div className="mt-1.5 inline-block rounded bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-800">
                    {item.impact}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.oneLiner}
                  </p>
                </div>

                <div className="mt-4 space-y-3.5 border-t border-slate-100 pt-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setSelectedWork(item)}
                      className="inline-flex items-center gap-1 text-slate-900 transition hover:text-blue-700"
                    >
                      <span>Architecture &amp; impact</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 transition hover:text-slate-950"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS & COLLEAGUE ENDORSEMENTS */}
        <section id="skills" className="scroll-mt-20 border-t border-slate-200 py-12">
          <h2 className="mb-6 text-xl font-semibold tracking-tight text-slate-950">
            Technical Skills
          </h2>

          <div className="divide-y divide-slate-200/80 rounded-xl border border-slate-200 bg-white">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-1 gap-2 px-5 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 sm:col-span-4">
                  {group.label}
                </div>
                <div className="flex flex-wrap gap-1.5 sm:col-span-8">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
              Colleague Notes
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {COLLEAGUE_NOTES.map((note) => (
                <figure
                  key={note.name}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-5"
                >
                  <blockquote className="text-sm leading-relaxed text-slate-700">
                    “{note.quote}”
                  </blockquote>
                  <figcaption className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{note.name}</span> · {note.context}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* EXECUTIVE CONTACT FOOTER */}
        <footer id="contact" className="scroll-mt-20 border-t border-slate-200 py-10">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="text-base font-semibold text-slate-950">
                Open to Release Engineering, Software Engineering &amp; Applied AI / FDE roles.
              </div>
              <div className="text-xs text-slate-500">
                {PROFILE.location} · © {new Date().getFullYear()} {PROFILE.name}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-700"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </a>
            </div>
          </div>
        </footer>
      </main>

      <ProjectDrawer item={selectedWork} onClose={() => setSelectedWork(null)} />
    </div>
  );
}
