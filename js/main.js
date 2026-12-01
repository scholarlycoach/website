/* ==========================================================================
   Scholarly Coach — Interactive Application Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initThemeToggle();
  initNeuralCanvas();
  initStageConsole();
  initServiceFilters();
  initServiceModal();
  initDiagnosticLab();
  initFaqSearch();
  initScrollEffects();
  initCounters();
  initContactForm();
});

/* 1. Footer Year */
function initYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* 2. Dark / Paper Light Theme Toggle */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');

  const savedTheme = localStorage.getItem('scholarly_theme') || 'dark';
  applyTheme(savedTheme);

  toggleBtn?.addEventListener('click', () => {
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('scholarly_theme', nextTheme);
  });

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (icon) {
      icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    }
  }
}

/* 3. Subtle Neural Knowledge-Graph Canvas */
function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let nodes = [];
  const NODE_COUNT = 34;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  function createNodes() {
    nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.1,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const dotColor = isLight ? 'rgba(200, 138, 4, 0.55)' : 'rgba(255, 195, 41, 0.55)';
    const lineRgb = isLight ? '10, 37, 45' : '255, 195, 41';

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          const alpha = (1 - dist / 145) * 0.22;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  createNodes();
  draw();
  window.addEventListener('resize', () => {
    resize();
    createNodes();
  });
}

/* 4. Interactive Hero Stage Explorer */
function initStageConsole() {
  const outputEl = document.getElementById('stageConsoleOutput');
  const stageBtns = document.querySelectorAll('.stage-pill');
  if (!outputEl || !stageBtns.length) return;

  const STAGES = {
    proposal: {
      code: 'PROTOCOL_01 // TOPIC_VALIDATION',
      title: 'Research Gap & Proposal Calibration',
      summary: 'Transform broad ideas into a sharp, committee-ready problem statement with validated novelty.',
      stack: ['Semantic Gap Matrix', 'RQ Alignment Canvas', '1-on-1 Mentor Review'],
      eta: '2–3 Weeks to Proposal Draft',
      service: 'Proposal & Methodology Architecture',
    },
    literature: {
      code: 'PROTOCOL_02 // LITERATURE_SYNTHESIS',
      title: 'S.C.O.P.E. AI-Assisted Synthesis',
      summary: 'Map 80–150 peer-reviewed studies ethically using structured AI triaging and verified Zotero pipelines.',
      stack: ['S.C.O.P.E. Mapping', 'Citation Graph Audit', 'Zero-Hallucination QA'],
      eta: '3–4 Weeks to Chapter 2 Synthesis',
      service: 'AI-Assisted Research Workflows',
    },
    methodology: {
      code: 'PROTOCOL_03 // RIGOR_ARCHITECTURE',
      title: 'Methodology, Sampling & Analysis Design',
      summary: 'Design defensible qualitative, quantitative, or mixed-methods protocols built to pass IRB and examiner scrutiny.',
      stack: ['Instrument Validation', 'Power & Coding Plan', 'Supervisor Alignment'],
      eta: '2–4 Weeks to Methods Lock',
      service: 'Proposal & Methodology Architecture',
    },
    publication: {
      code: 'PROTOCOL_04 // MANUSCRIPT_&_VIVA',
      title: 'Scholarly Editing, Journal R&R & Defense',
      summary: 'Line-by-line PhD editing, APA/IEEE/LaTeX compliance, journal targeting, and live mock defense coaching.',
      stack: ['PhD Peer Critique', 'R&R Rebuttal Matrix', 'Mock Viva Simulation'],
      eta: '7–14 Days Turnaround',
      service: 'Scholarly Editing & Critique',
    },
  };

  function renderStage(key) {
    const data = STAGES[key] || STAGES.proposal;
    outputEl.innerHTML = `
      <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
        <span class="font-mono-tech text-info" style="font-size: 0.74rem;">${data.code}</span>
        <span class="badge rounded-pill text-bg-dark border border-success-subtle text-success font-mono-tech">${data.eta}</span>
      </div>
      <h3 class="h6 fw-bold mb-2">${data.title}</h3>
      <p class="small text-secondary-custom mb-3">${data.summary}</p>
      <div class="d-flex flex-wrap gap-2 mb-3">
        ${data.stack.map(item => `<span class="badge rounded-pill border border-info-subtle text-info bg-transparent font-mono-tech">${item}</span>`).join('')}
      </div>
      <div class="d-flex justify-content-between align-items-center pt-2 border-top" style="border-color: var(--border-subtle) !important;">
        <span class="small text-muted-custom">Recommended track</span>
        <a href="#contact" class="small fw-semibold text-info text-decoration-none console-prefill-link" data-service="${data.service}">
          Book this protocol <i class="bi bi-arrow-right"></i>
        </a>
      </div>
    `;

    outputEl.querySelector('.console-prefill-link')?.addEventListener('click', (e) => {
      prefillServiceDropdown(e.currentTarget.getAttribute('data-service'));
    });
  }

  stageBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      stageBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderStage(btn.getAttribute('data-stage'));
    });
  });

  renderStage('proposal');
}

/* 5. Service Category Filter */
function initServiceFilters() {
  const filterBtns = document.querySelectorAll('#serviceFilters .filter-btn');
  const cards = document.querySelectorAll('#servicesGrid .service-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        const match = filter === 'all' || categories.includes(filter);
        card.classList.toggle('d-none', !match);
      });
    });
  });

  document.querySelectorAll('.prefill-service-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      prefillServiceDropdown(btn.getAttribute('data-service-name'));
    });
  });
}

function prefillServiceDropdown(serviceName) {
  const select = document.getElementById('serviceSelect');
  if (!select || !serviceName) return;
  for (const opt of select.options) {
    if (opt.value === serviceName) {
      select.value = serviceName;
      break;
    }
  }
}

/* 6. Service Scope Modal */
function initServiceModal() {
  const modalEl = document.getElementById('serviceDetailModal');
  if (!modalEl || typeof bootstrap === 'undefined') return;
  const bsModal = new bootstrap.Modal(modalEl);

  const SERVICE_DETAILS = {
    coaching: {
      tag: '1-ON-1 MENTORSHIP',
      title: 'PhD & Dissertation Coaching',
      overview: 'Dedicated doctoral mentorship designed to replace isolation and procrastination with structured weekly execution.',
      deliverables: [
        'Diagnostic audit of your current chapter drafts and supervisor comments',
        'Custom milestone Gantt roadmap tailored to your university calendar',
        'Live 1-on-1 accountability & problem-solving video sessions',
        'Mock proposal defense and final viva Q&A preparation',
      ],
      idealFor: 'PhD/DBA candidates facing writer’s block, part-time researchers balancing careers, or candidates preparing for defense.',
      serviceValue: 'PhD & Dissertation Coaching',
    },
    editing: {
      tag: 'PHD-LEVEL REVIEW',
      title: 'Scholarly Editing & Critique',
      overview: 'Deep academic editing performed by PhD holders and postdoctoral reviewers—beyond surface grammar into argument rigor.',
      deliverables: [
        'Tracked-changes edits for clarity, conciseness, and scholarly voice',
        'Margin critique highlighting logical leaps, weak transitions, or unsupported claims',
        'Citation and formatting alignment (APA 7, IEEE, Chicago, Harvard, MLA)',
        'Summary editorial memo with priority revision steps',
      ],
      idealFor: 'Theses, dissertations, journal manuscripts, grant proposals, lab reports, and conference papers.',
      serviceValue: 'Scholarly Editing & Critique',
    },
    ai: {
      tag: 'ETHICAL AI PIPELINES',
      title: 'AI-Assisted Research Workflows',
      overview: 'Hands-on training to integrate AI responsibly into your scholarly pipeline while preserving 100% academic integrity.',
      deliverables: [
        'Mastery of the S.C.O.P.E. Research Mapping workflow',
        'Automated literature discovery, screening, and Zotero matrix workflows',
        'Verification checklists to eliminate fabricated citations or AI-text flags',
        'University-compliant AI disclosure templates',
      ],
      idealFor: 'Researchers overwhelmed by 100+ papers or wanting faster, ethical synthesis workflows.',
      serviceValue: 'AI-Assisted Research Workflows',
    },
    methodology: {
      tag: 'DESIGN & RIGOR',
      title: 'Proposal & Methodology Architecture',
      overview: 'Structured guidance to lock down your conceptual model, hypotheses, sampling strategy, and analytical plan.',
      deliverables: [
        'Problem statement & research gap alignment matrix',
        'Quantitative, qualitative, or mixed-methods design blueprint',
        'Instrument selection, reliability/validity, and IRB ethics readiness review',
        'Statistical test or thematic coding strategy walkthrough',
      ],
      idealFor: 'Scholars preparing Chapter 1–3 proposals or responding to committee methodology revisions.',
      serviceValue: 'Proposal & Methodology Architecture',
    },
    publication: {
      tag: 'SCOPUS / SCI / Q1-Q2',
      title: 'Journal Publication Acceleration',
      overview: 'Strategic coaching and pre-submission peer critique to raise manuscript acceptance odds in high-impact journals.',
      deliverables: [
        'Shortlist of 3–5 scope-matched target journals with turnaround benchmarks',
        'Simulated Reviewer #2 critique before you submit',
        'Submission package polish: abstract, highlights, and cover letter',
        'Point-by-point response-to-reviewers (R&R) strategy matrix',
      ],
      idealFor: 'Doctoral candidates with publication requirements, postdocs, and faculty members.',
      serviceValue: 'Journal Publication Acceleration',
    },
    templates: {
      tag: 'TOOLKITS & GUIDANCE',
      title: 'University Projects & Smart Templates',
      overview: 'Ethical conceptual coaching for graduate coursework paired with modular Word, LaTeX, and Notion research kits.',
      deliverables: [
        'Pre-styled 5-chapter dissertation & thesis templates (Word + LaTeX)',
        'Notion Research OS & Excel/CSV Literature Synthesis Matrix',
        '1-on-1 conceptual walkthroughs for complex university research projects',
        'Rubric alignment check (strictly advisory, zero ghostwriting)',
      ],
      idealFor: 'Master’s students, early-stage PhD scholars, and researchers setting up a clean digital workflow.',
      serviceValue: 'University Projects & Smart Templates',
    },
  };

  document.querySelectorAll('.service-detail-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-service-id');
      const item = SERVICE_DETAILS[id];
      if (!item) return;

      document.getElementById('serviceModalTag').textContent = item.tag;
      document.getElementById('serviceModalTitle').textContent = item.title;
      document.getElementById('serviceModalBody').innerHTML = `
        <p class="text-secondary-custom mb-3">${item.overview}</p>
        <h4 class="h6 fw-bold text-info mb-2">Key Deliverables</h4>
        <ul class="list-unstyled mb-4">
          ${item.deliverables.map(d => `<li class="mb-2 d-flex gap-2"><i class="bi bi-check2-circle text-success mt-1"></i><span>${d}</span></li>`).join('')}
        </ul>
        <div class="p-3 rounded-3 border" style="border-color: var(--border-subtle) !important;">
          <span class="font-mono-tech small text-muted-custom d-block mb-1">BEST SUITED FOR</span>
          <span class="small">${item.idealFor}</span>
        </div>
      `;

      const selectBtn = document.getElementById('modalSelectServiceBtn');
      selectBtn.onclick = () => prefillServiceDropdown(item.serviceValue);
      bsModal.show();
    });
  });
}

/* 7. Interactive Research Readiness Lab */
function initDiagnosticLab() {
  const levelEl = document.getElementById('diagLevel');
  const bottleneckEl = document.getElementById('diagBottleneck');
  const urgencyEl = document.getElementById('diagUrgency');
  const resultEl = document.getElementById('diagnosticResult');
  const syncBtn = document.getElementById('syncRoadmapBtn');
  if (!levelEl || !bottleneckEl || !urgencyEl || !resultEl) return;

  const TRACK_MAP = {
    phd: 'PhD / Doctoral Candidate',
    dba: 'DBA / Executive Doctorate',
    masters: "Master's Student",
    faculty: 'Faculty / Postdoc Researcher',
  };

  const BOTTLENECK_DATA = {
    topic: {
      service: 'Proposal & Methodology Architecture',
      focus: 'Gap Validation & Research Question Calibration',
      phases: [
        'Run 30-paper S.C.O.P.E. citation cluster scan to isolate an under-explored gap',
        'Draft 3 testable research questions aligned with theoretical contribution',
        'Validate feasibility & scope in a 60-minute mentor review session',
      ],
    },
    lit: {
      service: 'AI-Assisted Research Workflows',
      focus: 'Ethical AI Synthesis & Literature Matrix Pipeline',
      phases: [
        'Configure Zotero + semantic search queries for high-signal paper triaging',
        'Build a thematic synthesis matrix to spot contradictions across studies',
        'Draft critical Chapter 2 narrative backed by verified primary citations',
      ],
    },
    method: {
      service: 'Proposal & Methodology Architecture',
      focus: 'Methodological Rigor & Analytical Alignment',
      phases: [
        'Lock research paradigm, sampling strategy, and validated instruments',
        'Audit statistical power or qualitative coding reliability protocols',
        'Prepare IRB ethics narrative and committee defense Q&A brief',
      ],
    },
    writing: {
      service: 'PhD & Dissertation Coaching',
      focus: 'Sprint Accountability & Structural Editing',
      phases: [
        'Deconstruct stalled chapters into 45-minute daily writing micro-blocks',
        'Apply modular Thesis Architecture Kit to eliminate blank-page friction',
        'Complete PhD-level structural edit for coherence and academic tone',
      ],
    },
    publish: {
      service: 'Journal Publication Acceleration',
      focus: 'Target Journal Positioning & Reviewer Rebuttal',
      phases: [
        'Benchmark 3 target Scopus/SCI journals matching contribution & scope',
        'Execute pre-submission Reviewer #2 simulation & prose tightening',
        'Construct point-by-point R&R matrix and compelling cover letter',
      ],
    },
  };

  const URGENCY_MAP = {
    sprint: { label: 'Within 2-4 Weeks (Urgent)', cadence: '2× Weekly Intensive Sprints + 48h Priority Critique' },
    quarter: { label: '1-3 Months', cadence: 'Weekly 1-on-1 Coaching + Chapter Checkpoints' },
    full: { label: '6+ Months (Full PhD Support)', cadence: 'Bi-Weekly Advisory + End-to-End Milestone Audits' },
  };

  let latestSummaryText = '';

  function renderDiagnostic() {
    const level = levelEl.value;
    const bottleneck = bottleneckEl.value;
    const urgency = urgencyEl.value;

    const bData = BOTTLENECK_DATA[bottleneck];
    const uData = URGENCY_MAP[urgency];
    const trackLabel = TRACK_MAP[level];

    latestSummaryText =
      `[Readiness Lab Blueprint]\n` +
      `Track: ${trackLabel}\n` +
      `Primary Focus: ${bData.focus}\n` +
      `Recommended Cadence: ${uData.cadence}\n` +
      `Action Plan: ${bData.phases.join(' -> ')}`;

    resultEl.innerHTML = `
      <div>
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
          <span class="font-mono-tech small text-info">BLUEPRINT GENERATED // READY</span>
          <span class="badge rounded-pill text-bg-dark border border-info-subtle text-info font-mono-tech">${trackLabel}</span>
        </div>
        <h3 class="h5 fw-bold mb-1">${bData.focus}</h3>
        <p class="small text-secondary-custom mb-3">Recommended Service: <strong class="text-info">${bData.service}</strong></p>

        <div class="p-3 rounded-3 border mb-3" style="border-color: var(--border-subtle) !important;">
          <div class="font-mono-tech small text-muted-custom mb-1">SUGGESTED CADENCE</div>
          <div class="small fw-semibold">${uData.cadence}</div>
        </div>

        <div class="font-mono-tech small text-muted-custom mb-2">3-STEP EXECUTION PROTOCOL</div>
        <ol class="small text-secondary-custom ps-3 mb-0">
          ${bData.phases.map(step => `<li class="mb-2">${step}</li>`).join('')}
        </ol>
      </div>
      <div class="pt-3 mt-3 border-top d-flex justify-content-between align-items-center flex-wrap gap-2" style="border-color: var(--border-subtle) !important;">
        <span class="font-mono-tech small text-success"><i class="bi bi-shield-check me-1"></i>100% Ethical Coaching Protocol</span>
        <span class="small text-muted-custom">Click button on left to pre-fill inquiry</span>
      </div>
    `;
  }

  [levelEl, bottleneckEl, urgencyEl].forEach(el => el.addEventListener('change', renderDiagnostic));
  renderDiagnostic();

  syncBtn?.addEventListener('click', () => {
    const bData = BOTTLENECK_DATA[bottleneckEl.value];
    const uData = URGENCY_MAP[urgencyEl.value];
    const trackLabel = TRACK_MAP[levelEl.value];

    const levelSelect = document.getElementById('academicLevel');
    const timelineSelect = document.getElementById('timeline');
    const briefInput = document.getElementById('projectBrief');

    if (levelSelect) levelSelect.value = trackLabel;
    prefillServiceDropdown(bData.service);
    if (timelineSelect) timelineSelect.value = uData.label;
    if (briefInput) briefInput.value = latestSummaryText;

    document.querySelectorAll('#contact .reveal').forEach(el => el.classList.add('in-view'));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    briefInput?.focus();
  });
}

/* 8. Live FAQ Search */
function initFaqSearch() {
  const searchInput = document.getElementById('faqSearch');
  const items = document.querySelectorAll('#faqAccordion .faq-item');
  const emptyMsg = document.getElementById('faqEmptyMsg');
  if (!searchInput || !items.length) return;

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      const match = !query || text.includes(query);
      item.classList.toggle('d-none', !match);
      if (match) visibleCount++;
    });

    emptyMsg?.classList.toggle('d-none', visibleCount > 0);
  });
}

/* 9. Reveal on Scroll & Back-to-Top */
function initScrollEffects() {
  const reveals = document.querySelectorAll('.reveal');
  const backToTop = document.getElementById('backToTop');

  const revealInTarget = (targetSelector) => {
    if (!targetSelector || targetSelector === '#') return;
    const section = document.querySelector(targetSelector);
    section?.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));
  };

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      revealInTarget(link.getAttribute('href'));
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
    );
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in-view'));
  }

  window.addEventListener('scroll', () => {
    if (!backToTop) return;
    backToTop.classList.toggle('visible', window.scrollY > 450);
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* 10. Animated Counters */
function initCounters() {
  const counters = document.querySelectorAll('.metric-value[data-count]');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animate(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(c => obs.observe(c));
  } else {
    counters.forEach(animate);
  }
}

/* 11. Contact Us Form Validation & Interactive Receipt */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const receipt = document.getElementById('contactReceipt');
  const refBadge = document.getElementById('receiptRefId');
  const summaryEl = document.getElementById('receiptSummary');
  const copyBtn = document.getElementById('copyReceiptBtn');
  const mailtoBtn = document.getElementById('mailtoFallbackBtn');
  const resetBtn = document.getElementById('resetContactBtn');
  if (!form) return;

  let formattedSummary = '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    e.stopPropagation();

    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }

    const data = {
      name: document.getElementById('fullName').value.trim(),
      email: document.getElementById('emailAddress').value.trim(),
      level: document.getElementById('academicLevel').value,
      service: document.getElementById('serviceSelect').value,
      discipline: document.getElementById('discipline').value.trim() || 'Not specified',
      timeline: document.getElementById('timeline').value,
      brief: document.getElementById('projectBrief').value.trim(),
    };

    const refId = 'REF-SC-' + Math.floor(1000 + Math.random() * 9000);
    formattedSummary =
      `Scholarly Coach Consultation Inquiry (${refId})\n` +
      `Name: ${data.name}\n` +
      `Email: ${data.email}\n` +
      `Academic Level: ${data.level}\n` +
      `Service: ${data.service}\n` +
      `Discipline: ${data.discipline}\n` +
      `Target Timeline: ${data.timeline}\n` +
      `Notes:\n${data.brief}`;

    if (refBadge) refBadge.textContent = refId;
    if (summaryEl) {
      summaryEl.textContent = `Thank you, ${data.name}. Your inquiry for "${data.service}" (${data.level}) has been logged under ${refId}. Copy your summary or open it directly in your email client below.`;
    }

    if (mailtoBtn) {
      const subject = encodeURIComponent(`[${refId}] ${data.service} Inquiry — ${data.name}`);
      const body = encodeURIComponent(formattedSummary);
      mailtoBtn.href = `mailto:contact@scholarlycoach.com?subject=${subject}&body=${body}`;
    }

    form.classList.add('d-none');
    receipt?.classList.remove('d-none');
  });

  copyBtn?.addEventListener('click', async () => {
    if (!formattedSummary) return;
    try {
      await navigator.clipboard.writeText(formattedSummary);
      copyBtn.innerHTML = '<i class="bi bi-check2 me-1"></i>Copied!';
      setTimeout(() => {
        copyBtn.innerHTML = '<i class="bi bi-clipboard me-1"></i>Copy Summary';
      }, 2000);
    } catch {
      copyBtn.textContent = 'Copy unavailable';
    }
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    form.classList.remove('was-validated', 'd-none');
    receipt?.classList.add('d-none');
  });
}
