import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Copy, Search } from 'lucide-react';
import { PROFILE, WORK_ITEMS, type WorkItem } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectWork: (item: WorkItem) => void;
  onCopyEmail: () => void;
}

interface ActionItem {
  id: string;
  label: string;
  meta: string;
  keywords: string;
  external?: boolean;
  run: () => void;
}

export function CommandPalette({ open, onClose, onSelectWork, onCopyEmail }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<ActionItem[]>(() => {
    const workActions: ActionItem[] = WORK_ITEMS.map((item) => ({
      id: item.id,
      label: `${item.num} / ${item.title} — ${item.metricBadge}`,
      meta: 'System',
      keywords: `${item.title} ${item.tag} ${item.stack.join(' ')}`,
      run: () => onSelectWork(item),
    }));

    return [
      ...workActions,
      {
        id: 'repo-acresignals',
        label: 'Open AcreSignals Repo on GitHub',
        meta: 'GitHub',
        keywords: 'acresignals code repo real estate python',
        external: true,
        run: () => window.open('https://github.com/AnmolMittal98/AcreSignals', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        meta: 'Contact',
        keywords: 'email mail contact copy',
        run: onCopyEmail,
      },
      {
        id: 'github',
        label: 'Open GitHub Profile (AnmolMittal98)',
        meta: 'External',
        keywords: 'github code repos',
        external: true,
        run: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
        meta: 'External',
        keywords: 'linkedin resume profile',
        external: true,
        run: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];
  }, [onCopyEmail, onSelectWork]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.meta} ${a.keywords}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        const act = filtered[selectedIdx];
        onClose();
        act.run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filtered, onClose, open, selectedIdx]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0D0E10]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#0D0E10] text-[#F4F4F1] shadow-[0_30px_90px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIdx(0);
                }}
                placeholder="Jump to a system, repo, or contact..."
                aria-label="Filter commands"
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <span className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                ESC
              </span>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-3 py-6 text-center font-mono text-xs text-zinc-500">
                  No matching action.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => {
                        onClose();
                        item.run();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                        active ? 'bg-[#FF4D2D] text-white' : 'text-zinc-200 hover:bg-white/10'
                      }`}
                    >
                      <span className="truncate font-medium">{item.label}</span>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wider ${
                          active ? 'text-white/90' : 'text-zinc-400'
                        }`}
                      >
                        {item.id === 'copy-email' && <Copy className="h-3 w-3" />}
                        <span>{item.meta}</span>
                        {item.external && <ArrowUpRight className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[10px] text-zinc-400">
              <span>↑↓ navigate · ↵ select</span>
              <span>⌘K anywhere</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
