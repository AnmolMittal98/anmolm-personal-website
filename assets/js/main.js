/* ==========================================================================
   Main Interactive Engine — Theme, Scroll-Spy, Reveal, Copy, Arch Nodes, ⌘K
   Zero dependencies · Safe relative paths for GitHub Pages subpath & root
   ========================================================================== */

(function () {
  'use strict';

  const EMAIL = 'anmolmit@alumni.usc.edu';
  const rootMeta = document.querySelector('meta[name="site-root"]');
  const SITE_ROOT = rootMeta ? rootMeta.getAttribute('content') : '.';

  function resolvePath(rel) {
    if (rel.startsWith('http://') || rel.startsWith('https://') || rel.startsWith('#')) {
      return rel;
    }
    return `${SITE_ROOT}/${rel}`.replace(/\/+/g, '/');
  }

  /* ------------------------------------------------------------------------
     1. Accessible Toast
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById('site-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'site-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2400);
  }

  /* ------------------------------------------------------------------------
     2. Theme Toggle (Light Architectural Paper / Dark Obsidian)
     ------------------------------------------------------------------------ */
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) {
      try {
        localStorage.setItem('am-theme', theme);
      } catch (_) {}
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const next = theme === 'dark' ? 'light' : 'dark';
      btn.setAttribute('aria-label', `Switch to ${next} theme`);
      btn.setAttribute('title', `Switch to ${next} theme`);
      const label = btn.querySelector('[data-theme-label]');
      if (label) {
        label.textContent = theme === 'dark' ? 'Light' : 'Dark';
      }
    });
  }

  function toggleTheme() {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    showToast(next === 'dark' ? 'Dark ink theme enabled' : 'Editorial paper theme enabled');
  }

  applyTheme(getTheme(), false);
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', toggleTheme);
  });

  /* ------------------------------------------------------------------------
     3. Copy Email with Graceful Fallback
     ------------------------------------------------------------------------ */
  async function copyEmail() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = EMAIL;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      showToast(`Copied ${EMAIL}`);
    } catch (_) {
      showToast(`Email: ${EMAIL}`);
    }
  }

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', copyEmail);
  });

  /* ------------------------------------------------------------------------
     4. Scroll-Spy for Sticky Rail Nav & Case-Study TOC
     ------------------------------------------------------------------------ */
  const spyLinks = Array.from(document.querySelectorAll('[data-spy-link]'));
  if (spyLinks.length > 0 && 'IntersectionObserver' in window) {
    const sections = spyLinks
      .map((link) => {
        const id = link.getAttribute('href')?.replace('#', '');
        const target = id ? document.getElementById(id) : null;
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    const setActive = (activeId) => {
      sections.forEach(({ link, target }) => {
        link.classList.toggle('is-active', target.id === activeId);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-12% 0px -65% 0px', threshold: 0 }
    );

    sections.forEach(({ target }) => observer.observe(target));
  }

  /* ------------------------------------------------------------------------
     5. Staggered Scroll Reveal (Respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (revealEls.length > 0) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-in'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     6. Subtle Ambient Cursor Spotlight (Desktop Pointer Only)
     ------------------------------------------------------------------------ */
  const spotlight = document.querySelector('.pointer-spotlight');
  if (spotlight && !prefersReduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let rafId = null;
    window.addEventListener(
      'pointermove',
      (e) => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          spotlight.style.setProperty('--spot-x', `${e.clientX}px`);
          spotlight.style.setProperty('--spot-y', `${e.clientY}px`);
          spotlight.classList.add('is-active');
          rafId = null;
        });
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     7. Interactive Architecture Diagram Nodes (Case-Study Pages)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-arch-diagram]').forEach((container) => {
    const nodes = Array.from(container.querySelectorAll('[data-arch-node]'));
    const titleEl = container.querySelector('[data-arch-title]');
    const bodyEl = container.querySelector('[data-arch-body]');
    if (!nodes.length || !titleEl || !bodyEl) return;

    const selectNode = (node) => {
      nodes.forEach((n) => {
        const active = n === node;
        n.classList.toggle('is-selected', active);
        n.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      titleEl.textContent = node.getAttribute('data-title') || '';
      bodyEl.textContent = node.getAttribute('data-detail') || '';
    };

    nodes.forEach((node) => {
      node.addEventListener('click', () => selectNode(node));
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectNode(node);
        }
      });
    });

    selectNode(nodes[0]);
  });

  /* ------------------------------------------------------------------------
     8. Command Palette (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  const COMMANDS = [
    {
      label: 'Home — Overview & Case Studies',
      meta: 'Page',
      keywords: 'home index overview portfolio',
      run: () => { window.location.href = resolvePath('index.html'); }
    },
    {
      label: 'Case Study 01 — FinePrintLens (Verifiable PDF AI)',
      meta: 'Case Study',
      keywords: 'fineprintlens pdf gemini verifier evals contract ai',
      run: () => { window.location.href = resolvePath('work/fineprintlens.html'); }
    },
    {
      label: 'Case Study 02 — AcreSignals (AI Market Pipeline)',
      meta: 'Case Study',
      keywords: 'acresignals real estate rss scraper fastapi pwa',
      run: () => { window.location.href = resolvePath('work/acresignals.html'); }
    },
    {
      label: 'Case Study 03 — Internal AI Workflows & Ops Platforms',
      meta: 'Case Study',
      keywords: 'mathworks claude ai agents release platform go react turnstile indeed annotation',
      run: () => { window.location.href = resolvePath('work/platforms-ai.html'); }
    },
    {
      label: 'Open FinePrintLens Live Demo ↗',
      meta: 'Live App',
      keywords: 'demo render fineprintlens live',
      run: () => { window.open('https://fineprintlens.onrender.com/', '_blank', 'noopener,noreferrer'); }
    },
    {
      label: 'Open AcreSignals Live App ↗',
      meta: 'Live App',
      keywords: 'demo vercel acresignals live',
      run: () => { window.open('https://acre-signals.vercel.app', '_blank', 'noopener,noreferrer'); }
    },
    {
      label: 'Copy Email (anmolmit@alumni.usc.edu)',
      meta: 'Action',
      keywords: 'email contact copy mail',
      run: () => copyEmail()
    },
    {
      label: 'Open GitHub Profile (AnmolMittal98) ↗',
      meta: 'External',
      keywords: 'github code repos',
      run: () => { window.open('https://github.com/AnmolMittal98', '_blank', 'noopener,noreferrer'); }
    },
    {
      label: 'Open LinkedIn Profile ↗',
      meta: 'External',
      keywords: 'linkedin resume profile',
      run: () => { window.open('https://www.linkedin.com/in/anmolmittal98/', '_blank', 'noopener,noreferrer'); }
    },
    {
      label: 'Toggle Light / Dark Theme',
      meta: 'Theme',
      keywords: 'dark light theme color mode',
      run: () => toggleTheme()
    }
  ];

  let cmdOverlay = null;
  let cmdInput = null;
  let cmdList = null;
  let filteredCommands = COMMANDS.slice();
  let selectedIdx = 0;
  let lastFocused = null;

  function buildCommandPalette() {
    if (cmdOverlay) return;
    cmdOverlay = document.createElement('div');
    cmdOverlay.className = 'cmd-overlay';
    cmdOverlay.setAttribute('role', 'dialog');
    cmdOverlay.setAttribute('aria-modal', 'true');
    cmdOverlay.setAttribute('aria-label', 'Quick navigation command palette');

    const dialog = document.createElement('div');
    dialog.className = 'cmd-dialog';

    const searchRow = document.createElement('div');
    searchRow.className = 'cmd-search-row';

    const searchIcon = document.createElement('span');
    searchIcon.className = 'cmd-prefix';
    searchIcon.textContent = '>';
    searchIcon.setAttribute('aria-hidden', 'true');

    cmdInput = document.createElement('input');
    cmdInput.type = 'text';
    cmdInput.className = 'cmd-input';
    cmdInput.placeholder = 'Jump to a case study, live app, or action...';
    cmdInput.setAttribute('aria-label', 'Filter navigation commands');

    searchRow.appendChild(searchIcon);
    searchRow.appendChild(cmdInput);

    cmdList = document.createElement('div');
    cmdList.className = 'cmd-list';
    cmdList.setAttribute('role', 'listbox');

    const footer = document.createElement('div');
    footer.className = 'cmd-footer';
    const hintLeft = document.createElement('span');
    hintLeft.textContent = '↑↓ navigate · ↵ open';
    const hintRight = document.createElement('span');
    hintRight.textContent = 'esc to close';
    footer.appendChild(hintLeft);
    footer.appendChild(hintRight);

    dialog.appendChild(searchRow);
    dialog.appendChild(cmdList);
    dialog.appendChild(footer);
    cmdOverlay.appendChild(dialog);
    document.body.appendChild(cmdOverlay);

    cmdOverlay.addEventListener('click', (e) => {
      if (e.target === cmdOverlay) closePalette();
    });

    cmdInput.addEventListener('input', () => {
      const q = cmdInput.value.trim().toLowerCase();
      filteredCommands = COMMANDS.filter((c) =>
        `${c.label} ${c.meta} ${c.keywords}`.toLowerCase().includes(q)
      );
      selectedIdx = 0;
      renderCommands();
    });

    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filteredCommands.length) {
          selectedIdx = (selectedIdx + 1) % filteredCommands.length;
          renderCommands();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filteredCommands.length) {
          selectedIdx = (selectedIdx - 1 + filteredCommands.length) % filteredCommands.length;
          renderCommands();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIdx]) {
          const cmd = filteredCommands[selectedIdx];
          closePalette();
          cmd.run();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      }
    });
  }

  function renderCommands() {
    while (cmdList.firstChild) cmdList.removeChild(cmdList.firstChild);

    if (!filteredCommands.length) {
      const empty = document.createElement('div');
      empty.className = 'cmd-empty';
      empty.textContent = 'No matching destination.';
      cmdList.appendChild(empty);
      return;
    }

    filteredCommands.forEach((cmd, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item' + (idx === selectedIdx ? ' is-selected' : '');
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', idx === selectedIdx ? 'true' : 'false');

      const labelSpan = document.createElement('span');
      labelSpan.textContent = cmd.label;

      const metaSpan = document.createElement('span');
      metaSpan.className = 'cmd-item__meta';
      metaSpan.textContent = cmd.meta;

      btn.appendChild(labelSpan);
      btn.appendChild(metaSpan);

      btn.addEventListener('mouseenter', () => {
        selectedIdx = idx;
        renderCommands();
      });
      btn.addEventListener('click', () => {
        closePalette();
        cmd.run();
      });
      cmdList.appendChild(btn);
    });
  }

  function openPalette() {
    buildCommandPalette();
    lastFocused = document.activeElement;
    filteredCommands = COMMANDS.slice();
    selectedIdx = 0;
    cmdInput.value = '';
    renderCommands();
    cmdOverlay.classList.add('is-open');
    requestAnimationFrame(() => cmdInput.focus());
  }

  function closePalette() {
    if (!cmdOverlay) return;
    cmdOverlay.classList.remove('is-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.querySelectorAll('[data-open-cmd]').forEach((btn) => {
    btn.addEventListener('click', openPalette);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdOverlay && cmdOverlay.classList.contains('is-open')) {
        closePalette();
      } else {
        openPalette();
      }
    } else if (e.key === 'Escape' && cmdOverlay && cmdOverlay.classList.contains('is-open')) {
      closePalette();
    }
  });
})();
