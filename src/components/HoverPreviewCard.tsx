import { AnimatePresence, motion, MotionValue, useSpring, useTransform } from 'motion/react';
import type { WorkItem } from '../data/portfolio';

interface HoverPreviewCardProps {
  item: WorkItem | null;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

/**
 * Option 6 signature: 3D spring-tilted dark-glass preview card floating smoothly
 * beside the cursor with living animated micro-demos inside.
 */
export function HoverPreviewCard({ item, mouseX, mouseY }: HoverPreviewCardProps) {
  const springX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  // Subtle 3D tilt driven by pointer position on viewport
  const rotateY = useTransform(springX, [200, 1200], [-7, 7]);
  const rotateX = useTransform(springY, [150, 750], [5, -5]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="floating-preview"
          style={{
            x: springX,
            y: springY,
            rotateX,
            rotateY,
            transformPerspective: 900,
          }}
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[328px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 bg-[#0B0D10]/95 p-4 text-[#F4F4F1] shadow-[0_30px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl lg:block"
          aria-hidden="true"
        >
          {/* Specular top edge */}
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FF4D2D]" />
              <span className="font-mono text-[10px] tracking-widest text-zinc-400">
                {item.num} // {item.title}
              </span>
            </div>
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
              {item.metricBadge}
            </span>
          </div>

          <MicroDemo kind={item.previewKind} />

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-2.5 font-mono text-[10px] text-zinc-400">
            <span className="truncate">{item.stack.slice(0, 3).join(' · ')}</span>
            <span className="shrink-0 text-zinc-200">Click to inspect →</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MicroDemo({ kind }: { kind: WorkItem['previewKind'] }) {
  if (kind === 'acresignals') {
    return (
      <div className="space-y-2.5">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-zinc-400">
            <span>NCR SIGNAL STREAM</span>
            <span className="text-cyan-300">11 RSS + RERA</span>
          </div>
          <svg viewBox="0 0 240 46" className="h-11 w-full">
            <motion.path
              d="M 4 38 C 32 34, 48 16, 78 24 C 108 32, 134 10, 168 16 C 194 20, 212 8, 236 6"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
            <circle cx="236" cy="6" r="3.5" fill="#22D3EE" />
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
          <div className="rounded-md bg-white/[0.05] px-2 py-1.5 text-zinc-300">
            <div className="text-zinc-500">CALCULATORS</div>
            <div className="text-white">EMI · Yield · Duty</div>
          </div>
          <div className="rounded-md bg-white/[0.05] px-2 py-1.5 text-zinc-300">
            <div className="text-zinc-500">SCHEDULE</div>
            <div className="text-emerald-300">Daily 23:30 UTC</div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'claude') {
    return (
      <div className="rounded-lg border border-white/10 bg-black/70 p-3 font-mono text-[11px] leading-relaxed">
        <div className="text-zinc-500">$ claude-agent run release-sync</div>
        <motion.div
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.08 }}
          className="text-cyan-300"
        >
          → loading custom skill: doc-sync
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.22 }}
          className="text-zinc-300"
        >
          → Win / Linux / macOS clusters OK
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.36 }}
          className="mt-1 font-semibold text-emerald-400"
        >
          ✓ manual effort reduced 30–40%
        </motion.div>
      </div>
    );
  }

  if (kind === 'turnstile') {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-2.5">
          <div>
            <div className="font-mono text-[10px] text-emerald-300">EDGE BOT SHIELD</div>
            <div className="font-display text-xl font-bold text-white">95% Blocked</div>
          </div>
          <div className="flex items-end gap-1">
            {[18, 28, 12, 34, 22, 10].map((h, idx) => (
              <motion.span
                key={idx}
                initial={{ scaleY: 0.3 }}
                animate={{ scaleY: [0.4, 1, 0.5] }}
                transition={{ duration: 1.4, repeat: Infinity, delay: idx * 0.12 }}
                style={{ height: h }}
                className="w-1.5 origin-bottom rounded-full bg-emerald-400"
              />
            ))}
          </div>
        </div>
        <div className="flex justify-between font-mono text-[10px] text-zinc-400">
          <span>Go + React + SQL Hub</span>
          <span className="text-zinc-200">Redis Audit · Rails</span>
        </div>
      </div>
    );
  }

  if (kind === 'dataops') {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-3 font-mono text-[10px]">
          <span className="rounded bg-white/10 px-2 py-1 text-zinc-200">Ingest</span>
          <span className="text-[#FF4D2D]">→</span>
          <span className="rounded bg-[#FF4D2D]/20 px-2 py-1 text-[#FF9B87]">Auto-QC</span>
          <span className="text-[#FF4D2D]">→</span>
          <span className="rounded bg-emerald-400/20 px-2 py-1 text-emerald-300">-80% Labor</span>
        </div>
        <div className="font-mono text-[10px] text-zinc-400">
          Distributed US/China/India team · Indeed.com · +30% Flutter ops
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-3 font-mono text-[10px]">
        <span className="rounded bg-white/10 px-2 py-1 text-zinc-200">Meetings</span>
        <span className="text-cyan-300">→</span>
        <span className="rounded bg-cyan-400/20 px-2 py-1 text-cyan-200">Vector DB</span>
        <span className="text-cyan-300">→</span>
        <span className="rounded bg-white/10 px-2 py-1 text-white">Synthesis</span>
      </div>
      <div className="font-mono text-[10px] text-zinc-400">
        Python · RAG · AWS &amp; GCP MLOps pipelines
      </div>
    </div>
  );
}
