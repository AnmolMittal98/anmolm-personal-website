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
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={item.title}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0D0E10]/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-[#DDDCD6] bg-[#F4F4F1] p-6 shadow-2xl sm:p-8"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#DDDCD6] pb-4">
                <span className="font-mono text-xs tracking-widest text-[#5A5C60]">
                  {item.num} / {item.tag} · {item.year}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DDDCD6] bg-white text-[#0D0E10] transition hover:border-[#0D0E10]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                <span className="inline-block rounded-full bg-[#FF4D2D] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-white">
                  {item.metricBadge}
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0D0E10]">
                  {item.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#383A3E]">{item.summary}</p>
              </div>

              <div className="space-y-2.5 border-t border-[#DDDCD6] pt-5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#5A5C60]">
                  Key Engineering Proof
                </div>
                <ul className="space-y-2">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0D0E10]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4D2D]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 border-t border-[#DDDCD6] pt-5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#5A5C60]">
                  Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#DDDCD6] bg-white px-2.5 py-1 font-mono text-xs text-[#0D0E10]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#DDDCD6] pt-5">
              {item.liveUrl && (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0E10] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#FF4D2D]"
                >
                  <span>Open Live App</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {item.githubUrl && (
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0D0E10]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#0D0E10] transition hover:border-[#0D0E10]"
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
              )}
              {!item.liveUrl && !item.githubUrl && (
                <span className="font-mono text-xs text-[#5A5C60]">
                  Production proprietary system · architecture &amp; outcomes verified
                </span>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
