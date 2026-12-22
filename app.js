(() => {
  'use strict';

  const EN = {
    'nav.arch': 'Architecture',
    'nav.loop': 'Control loop',
    'nav.shots': 'Screenshots',
    'hero.eyebrow': 'Engineering showcase · Dashboard &amp; orchestration',
    'hero.title': 'Build-Anything <span class="dash">—</span> <em>Autonomous Multi-Agent Engineering Platform</em>',
    'hero.lead': 'How a single developer ships production-grade software around the clock with orchestrated AI agents: planned, built in parallel, independently reviewed, automatically tested and released — all steered from one dashboard.',
    'hero.cta1': 'View architecture',
    'hero.cta2': 'Screenshots',
    'hero.cta3': 'Brain Fog showcase ↗',
    'kpi.1': 'PRs in 24 h',
    'kpi.2': 'review gate before every merge',
    'kpi.3': 'cloud &amp; PC mains in parallel',
    'kpi.4s': '2-stage',
    'kpi.4': 'auto-test in isolated Git worktrees',
    'arch.eyebrow': 'Under the hood',
    'arch.title': 'Engineering architecture',
    'arch.lead': 'Build-Anything is not a single chat with an AI — it is a system of specialised agents with clear roles, hard quality gates and self-monitoring.',
    'c1.t': 'Multi-agent orchestration',
    'c1.p': 'A hierarchy of one <strong>lead main</strong>, any number of <strong>sub-mains</strong>, isolated <strong>build agents</strong> and independent <strong>reviewers</strong>. Every role has its own versioned rulebook and clearly scoped permissions.',
    'c2.t': 'Isolated worktrees &amp; build slots',
    'c2.p': 'Every build job runs in its own Git worktree with a dedicated build slot — parallel builds without file or target conflicts. Resources and disk space are cleaned up automatically.',
    'c3.t': 'Cross-model reviewer gate',
    'c3.p': 'Every PR is reviewed by an <strong>independent model family</strong> against strict criteria: <code>MERGE</code> or <code>REWORK</code>. No self-merge — auto-merge only with green CI and a matching reviewer SHA.',
    'c4.t': 'Two-stage auto-test',
    'c4.p': '<strong>Stage 1:</strong> WebDriver/headless — UI geometry, interactions, latency and regression checks. <strong>Stage 2:</strong> the real, signed release artifact is launched and verified end to end.',
    'c5.t': 'Self-healing watchdog',
    'c5.p': 'Detects stuck lanes and agents, rotates sessions after 8 h with a clean handover (no context compaction) and automatically switches to free quota when limits are hit.',
    'c6.t': 'Multi-provider quota &amp; reserve control',
    'c6.p': 'Tracks 5-hour and weekly quotas across several AI providers, prioritises quota that is about to expire and protects configurable reserves — so no paid quota goes to waste.',
    'loop.eyebrow': 'Closed control loop',
    'loop.title': 'From task to tested release',
    'loop.lead': 'Every step is automated and monitored. Findings from testing and the watchdog flow back into the control layer as new tasks.',
    'loop.cap': 'Fig. 1 — The closed loop: control → mains → isolated builders → cross-model reviewer &amp; CI → auto-merge → auto-test &amp; watchdog → back to control.',
    'svg.n1': 'Control',
    'svg.n1a': 'Dashboard',
    'svg.n1b': 'Coordinator',
    'svg.n2': 'Lead & sub-mains',
    'svg.n2a': 'Cloud & PC',
    'svg.n2b': 'plan · split',
    'svg.n3': 'Worktree builders',
    'svg.n3a': 'parallel · isolated',
    'svg.n4': 'Cross-model reviewer',
    'svg.n4a': '+ CI gate',
    'svg.n4b': 'MERGE | REWORK',
    'svg.n5a': 'green CI',
    'svg.n5b': '+ reviewer SHA match',
    'svg.n6': 'Auto-test',
    'svg.n6a': 'stage 1 + 2',
    'svg.rework': 'REWORK → back to builder',
    'svg.feedback': 'Findings, alerts & handovers → new tasks',
    'svg.quota': 'Cross-cutting: quota & reserve control across all AI providers · session rotation after 8 h',
    'shots.eyebrow': 'Real views',
    'shots.title': 'The dashboard in operation',
    'shots.lead': 'Original captures of the running dashboard (anonymised). Click to enlarge.',
    's1.t': 'Cockpit',
    's1.p': 'Control centre: running mains (PC &amp; cloud), build lanes, disk usage, real alerts and live quota of every provider at a glance.',
    's2.t': 'Mains &amp; multi-agent control',
    's2.p': 'Lead and sub-mains with role, model and cadence; instant stop, restart and hand-over; below, the parallel build lanes with live log.',
    's3.t': 'Pipeline &amp; roles',
    's3.p': 'The whole process in six phases — from idea through build &amp; review, code audit and auto-test to release — plus the rulebook of every AI role.',
    's4.t': 'Quota &amp; model control',
    's4.p': 'Weekly and 5-hour quotas against an ideal line: “behind”, “on pace” or “about to expire” — including CI-minutes budget and reserve protection.',
    'footer.p': 'Build-Anything is the private engineering platform behind <strong>Brain Fog</strong>. This page is a standalone static showcase — no source code, no trackers.'
  };

  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const isSvg = el => el instanceof SVGElement;
  const DE = new Map(nodes.map(el => [el, isSvg(el) ? el.textContent : el.innerHTML]));
  const buttons = document.querySelectorAll('.lang button');

  function setLang(lang) {
    nodes.forEach(el => {
      const key = el.dataset.i18n;
      const val = lang === 'en' && EN[key] !== undefined ? EN[key] : DE.get(el);
      if (isSvg(el)) el.textContent = val; else el.innerHTML = val;
    });
    document.documentElement.lang = lang;
    document.title = lang === 'en'
      ? 'Build-Anything — Autonomous Multi-Agent Engineering Platform'
      : 'Build-Anything — Autonome Multi-Agent-Entwicklungsplattform';
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('ba-lang', lang); } catch (_) { /* ignore */ }
  }

  buttons.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let saved = 'de';
  try { saved = localStorage.getItem('ba-lang') || 'de'; } catch (_) { /* ignore */ }
  if (saved === 'en') setLang('en');

  // Lightbox
  const dlg = document.querySelector('.lightbox');
  const lbImg = dlg.querySelector('img');
  const lbCap = dlg.querySelector('figcaption');
  const shots = [...document.querySelectorAll('.shot')];
  let current = 0;

  function show(i) {
    current = (i + shots.length) % shots.length;
    const img = shots[current].querySelector('img');
    const cap = shots[current].querySelector('figcaption');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.innerHTML = cap.querySelector('strong').outerHTML + ' — ' + cap.querySelector('span').innerHTML;
  }

  document.querySelectorAll('.shot-btn').forEach(btn => btn.addEventListener('click', () => {
    show(Number(btn.dataset.index));
    dlg.showModal();
  }));
  dlg.querySelector('.lb-close').addEventListener('click', () => dlg.close());
  dlg.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
  dlg.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  document.addEventListener('keydown', e => {
    if (!dlg.open) return;
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
