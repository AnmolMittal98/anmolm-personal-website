import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, Command, Copy, Github, Linkedin, Mail } from 'lucide-react';
import {
  COLLEAGUE_NOTES,
  EDUCATION,
  PROFILE,
  ROLES,
  USP_METRICS,
  WORK_ITEMS,
  type WorkItem,
} from './data/portfolio';
import { CommandPalette } from './components/CommandPalette';
import { FluidChromeCanvas } from './components/FluidChromeCanvas';
import { HoverPreviewCard } from './components/HoverPreviewCard';
import { LiveClock } from './components/LiveClock';
import { ProjectDrawer } from './components/ProjectDrawer';

export default function App() {
  const [hoveredWork, setHoveredWork] = useState<WorkItem | null>(null);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [openRoleId, setOpenRoleId] = useState<string>(ROLES[0].id);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const mouseX = useMotionValue(900);
  const mouseY = useMotionValue(420);

  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleWorkPointerMove = (e: React.PointerEvent) => {
    const clampedX = Math.min(window.innerWidth - 200, Math.max(200, e.clientX + 210));
    const clampedY = Math.min(window.innerHeight - 160, Math.max(150, e.clientY));
    mouseX.set(clampedX);
    mouseY.set(clampedY);
  };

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
    <div className="min-h-screen bg-[#F4F4F1] text-[#0D0E10]">
      {/* Top Monolith Utility Rail + Scroll Progress Hairline */}
      <header className="sticky top-0 z-30 border-b border-[#DDDCD6] bg-[#F4F4F1]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#0D0E10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D2D]/60 focus-visible:rounded"
          >
            <span>ANMOL MITTAL</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D2D]" />
            <span className="hidden text-[#5A5C60] sm:inline">©2027</span>
          </a>

          <div className="hidden md:block">
            <LiveClock />
          </div>

          <nav className="flex items-center gap-3 font-mono text-xs tracking-wider text-[#5A5C60] sm:gap-5">
            <a href="#work" className="hidden transition hover:text-[#0D0E10] sm:inline">WORK</a>
            <a href="#experience" className="hidden transition hover:text-[#0D0E10] sm:inline">EXPERIENCE</a>
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Open command menu"
              className="inline-flex items-center gap-1 rounded-full border border-[#0D0E10]/15 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#0D0E10] transition hover:border-[#0D0E10]"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0D0E10]/15 bg-white px-3 py-1.5 text-[11px] font-medium text-[#0D0E10] transition hover:border-[#0D0E10]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'COPIED' : 'EMAIL'}</span>
            </button>
          </nav>
        </div>
        <motion.div
          style={{ scaleX: scrollScaleX }}
          className="h-[2px] w-full origin-left bg-[#FF4D2D]"
          aria-hidden="true"
        />
      </header>

      <main id="top" className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* KINETIC MONOLITH HERO + OPTION 4 LIQUID CHROME + USP FRONT & CENTER */}
        <section className="pb-12 pt-8 sm:pb-16 sm:pt-12">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="monolith-wordmark text-[clamp(3.15rem,11.2vw,10.2rem)] font-bold uppercase text-[#0D0E10]"
          >
            ANMOL MITTAL
            <span className="inline-block text-[#FF4D2D]">.</span>
          </motion.h1>

          {/* Employee USP + Option 4 Interactive Liquid-Chrome Canvas Strip */}
          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#DDDCD6] pt-7 lg:grid-cols-12 lg:items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between gap-6 lg:col-span-7"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-wider text-[#5A5C60]">
                  <span>{PROFILE.orgLine}</span>
                  <span className="rounded-full bg-[#FF4D2D] px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-white">
                    RELEASE + AI
                  </span>
                </div>

                <p className="max-w-2xl font-display text-2xl font-medium leading-[1.22] tracking-tight text-[#0D0E10] sm:text-3xl">
                  {PROFILE.usp}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0E10] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#FF4D2D]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0D0E10]/20 bg-white px-4 py-2 text-xs font-medium text-[#0D0E10] transition hover:border-[#0D0E10]"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0D0E10]/20 bg-white px-4 py-2 font-mono text-xs text-[#0D0E10] transition hover:border-[#0D0E10]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{copied ? 'Copied!' : PROFILE.email}</span>
                  </button>
                </div>
              </div>

              {/* 3-Metric Kinetic Proof Bar */}
              <div className="grid grid-cols-3 gap-3 border-t border-[#DDDCD6] pt-5">
                {USP_METRICS.map((m) => (
                  <div key={m.value} className="space-y-1">
                    <div className="font-display text-2xl font-bold tracking-tight text-[#0D0E10] sm:text-3xl">
                      {m.value}
                    </div>
                    <div className="text-xs leading-snug text-[#5A5C60]">{m.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right 5 cols: Option 4 Interactive Liquid-Chrome Shader Viewport */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[210px] overflow-hidden rounded-2xl border border-[#0D0E10]/15 bg-[#07080A] shadow-[0_20px_50px_rgba(13,14,16,0.14)] lg:col-span-5"
            >
              <FluidChromeCanvas />
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3.5 font-mono text-[10px] tracking-widest text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  ACTIVE // MATHWORKS
                </span>
                <span>INTERACTIVE CANVAS</span>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                <div>
                  <div className="font-mono text-[10px] tracking-wider text-zinc-400">CORE FOCUS</div>
                  <div className="font-display text-sm font-semibold text-white">
                    Go · React · Claude AI · Python · Cloud
                  </div>
                </div>
                <span className="font-mono text-[10px] text-cyan-300">MOVE CURSOR ↗</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* OVERSIZED INTERACTIVE WORK INDEX + FLOATING 3D HOVER PREVIEWS */}
        <section
          id="work"
          className="border-t border-[#DDDCD6] py-10 sm:py-14"
          onPointerMove={handleWorkPointerMove}
          onPointerLeave={() => setHoveredWork(null)}
        >
          <div className="mb-6 flex items-baseline justify-between">
            <span className="font-mono text-xs tracking-widest text-[#5A5C60]">
              SELECTED SYSTEMS (HOVER TO PREVIEW · CLICK FOR DETAILS)
            </span>
            <span className="hidden font-mono text-xs text-[#5A5C60] sm:inline">01 — 05</span>
          </div>

          <div className="divide-y divide-[#DDDCD6] border-y border-[#DDDCD6]">
            {WORK_ITEMS.map((item) => {
              const isHovered = hoveredWork?.id === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredWork(item)}
                  onFocus={() => setHoveredWork(item)}
                  onBlur={() => setHoveredWork(null)}
                  onClick={() => setSelectedWork(item)}
                  className="group relative -mx-2 flex w-[calc(100%+1rem)] flex-col gap-2 rounded-lg px-2 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D2D]/50 sm:flex-row sm:items-center sm:justify-between sm:py-7"
                >
                  <motion.span
                    initial={false}
                    animate={{ scaleX: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute bottom-0 left-2 right-2 h-[2px] origin-left bg-[#FF4D2D]"
                  />

                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-mono text-sm text-[#5A5C60] transition group-hover:text-[#FF4D2D]">
                      {item.num} /
                    </span>
                    <span className="font-display text-2xl font-bold tracking-tight text-[#0D0E10] transition-transform duration-200 group-hover:translate-x-1.5 sm:text-4xl">
                      {item.title}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider transition ${
                        item.githubUrl
                          ? 'bg-[#FF4D2D] text-white'
                          : 'border border-[#DDDCD6] bg-white text-[#0D0E10] group-hover:border-[#0D0E10]'
                      }`}
                    >
                      {item.githubUrl ? `[ ${item.metricBadge} ↗ ]` : item.metricBadge}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="text-xs text-[#5A5C60] sm:hidden">{item.oneLiner}</span>
                    <span className="hidden font-mono text-xs tracking-wider text-[#5A5C60] md:inline">
                      {item.tag}
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DDDCD6] bg-white text-[#0D0E10] transition group-hover:border-[#FF4D2D] group-hover:bg-[#FF4D2D] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* COMPACT INTERACTIVE EXPERIENCE, EDUCATION & 2-LINE SOCIAL PROOF */}
        <section id="experience" className="py-10 sm:py-14">
          <div className="mb-6 flex items-baseline justify-between">
            <span className="font-mono text-xs tracking-widest text-[#5A5C60]">
              CAREER TRACK RECORD · CLICK TO EXPAND
            </span>
            <span className="font-mono text-xs text-[#5A5C60]">MATHWORKS · INDEED.COM · USC</span>
          </div>

          <div className="space-y-2.5">
            {ROLES.map((role) => {
              const isOpen = openRoleId === role.id;
              return (
                <div
                  key={role.id}
                  className="overflow-hidden rounded-xl border border-[#DDDCD6] bg-white transition hover:border-[#0D0E10]/30"
                >
                  <button
                    type="button"
                    onClick={() => setOpenRoleId(isOpen ? '' : role.id)}
                    aria-expanded={isOpen}
                    className="flex w-full flex-col gap-2 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF4D2D]/50 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="w-24 font-mono text-xs text-[#5A5C60]">{role.period}</span>
                      <span className="font-display text-lg font-bold text-[#0D0E10]">{role.company}</span>
                      <span className="text-sm text-[#5A5C60]">{role.role}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <span className="rounded-full bg-[#F4F4F1] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0D0E10]">
                        {role.metric}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#5A5C60] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#FF4D2D]' : ''
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#ECEBE6] bg-[#FAF9F6] px-5 py-4 sm:pl-[7.5rem]">
                          <ul className="space-y-1.5">
                            {role.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2.5 text-sm text-[#383A3E]">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4D2D]" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* 1-Line Education + 2-Card Colleague Proof */}
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.school}
                className="flex items-center justify-between rounded-xl border border-[#DDDCD6] bg-white/75 px-5 py-3.5"
              >
                <div>
                  <div className="font-display text-sm font-semibold text-[#0D0E10]">{edu.school}</div>
                  <div className="text-xs text-[#5A5C60]">{edu.degree}</div>
                </div>
                <span className="font-mono text-xs text-[#5A5C60]">{edu.period}</span>
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {COLLEAGUE_NOTES.map((note) => (
              <figure
                key={note.name}
                className="flex flex-col justify-between gap-2.5 rounded-xl border border-[#DDDCD6] bg-white/60 px-5 py-4"
              >
                <blockquote className="text-xs leading-relaxed text-[#383A3E]">
                  “{note.quote}”
                </blockquote>
                <figcaption className="font-mono text-[11px] text-[#5A5C60]">
                  <span className="font-semibold text-[#0D0E10]">{note.name}</span> · {note.context}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* MINIMAL CONTACT FOOTER */}
        <footer className="flex flex-col items-start justify-between gap-4 border-t border-[#DDDCD6] py-8 sm:flex-row sm:items-center">
          <div>
            <div className="font-display text-lg font-bold text-[#0D0E10]">
              Open to FDE, Applied AI &amp; AI Platform teams.
            </div>
            <div className="font-mono text-xs text-[#5A5C60]">
              Greater Boston, MA · React 19, Tailwind v4 &amp; Motion · Press ⌘K
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0E10] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#FF4D2D]"
            >
              <span>{PROFILE.email}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#DDDCD6] bg-white px-3.5 py-2 font-mono text-xs text-[#0D0E10] transition hover:border-[#0D0E10]"
            >
              GITHUB ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#DDDCD6] bg-white px-3.5 py-2 font-mono text-xs text-[#0D0E10] transition hover:border-[#0D0E10]"
            >
              LINKEDIN ↗
            </a>
          </div>
        </footer>
      </main>

      {/* Option 6 Floating 3D Spring-Tilted Hover Preview */}
      <HoverPreviewCard item={hoveredWork} mouseX={mouseX} mouseY={mouseY} />

      {/* Slide-Over Detail Sheet on Row Click */}
      <ProjectDrawer item={selectedWork} onClose={() => setSelectedWork(null)} />

      {/* Motion Command Palette (⌘K) */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onSelectWork={(item) => setSelectedWork(item)}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  );
}
