import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { WorkItem } from '../data/portfolio';

interface ProjectDrawerProps {
  item: WorkItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ item, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/35 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="font-mono text-xs text-slate-500">
                  {item.category} · {item.year}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-slate-400 hover:text-slate-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 font-mono text-xs font-medium text-blue-800">
                  {item.impact}
                </span>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">{item.summary}</p>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Engineering Highlights
                </h3>
                <ul className="space-y-2.5">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
              {item.githubUrl ? (
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  <Github className="h-4 w-4" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="text-xs text-slate-500">
                  Proprietary production system — architecture and outcomes verified in production.
                </span>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
