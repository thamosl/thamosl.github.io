/**
 * Portfolio Interactive Controller — Thamotharan D
 * Single-theme Light Mode portfolio interactions:
 * - Hero role typing effect
 * - Navbar scroll state, scroll-spy, and mobile drawer
 * - Project category filtering & detail modal
 * - IntersectionObserver scroll reveal
 * - Clipboard email copy & mailto contact form with toast feedback
 */

'use strict';

const CONTACT_EMAIL = 'thamotharan.ofi@gmail.com';

const HERO_ROLES = [
  'AI/ML Engineer & Agentic AI Builder',
  'Multi-Agent & Voice AI Systems',
  'Production RAG & LLM Evaluation'
];

/**
 * Verified project data store keyed by `data-project-id`.
 */
const PROJECTS_DATA = {
  'beep-voice': {
    title: 'BEEP Voice Agent',
    category: 'Voice AI • ~1.3s E2E Latency (891ms LLM • 442ms TTS)',
    summary:
      'Real-time WebRTC voice assistant paired with an MCP tool server for OS, browser, and Workspace automation with verbal confirmation guardrails.',
    highlights: [
      'Achieved ~1.3s end-to-end voice latency (891ms LLM inference + 442ms TTS synthesis) across the streaming audio pipeline.',
      'Orchestrated Pipecat real-time audio with Silero VAD barge-in detection, Deepgram STT, and Cartesia TTS over WebRTC.',
      'Integrated LangGraph reasoning workflows with an MCP tool server for OS, browser, and Workspace automation.',
      'Enforced verbal confirmation guardrails and prompt-injection defenses before sensitive tool execution.'
    ],
    tech: ['Python', 'Pipecat', 'LangGraph', 'MCP', 'Silero VAD', 'Deepgram', 'Cartesia'],
    github: 'https://github.com/thamosl/BEEP_Voice_Agent'
  },
  'it-support-rag': {
    title: 'IT Support Agentic RAG',
    category: 'Agentic RAG • 68% → 90%+ Accuracy via LLM-as-a-Judge',
    summary:
      'Agentic RAG with semantic retrieval and web-search fallback; boosted accuracy from 68% to 90%+ via LLM-as-a-Judge evaluation and guardrails, deployed as Pytest-verified FastAPI microservices.',
    highlights: [
      'Boosted answer accuracy from 68% to 90%+ through LangGraph agentic routing, query rewriting, and LLM-as-a-Judge evaluation.',
      'Combined Pinecone semantic retrieval with automated web-search fallback for out-of-corpus IT troubleshooting queries.',
      'Instrumented end-to-end tracing with LangSmith and enforced input/output guardrails.',
      'Deployed as Pytest-verified FastAPI microservices containerized with Docker.'
    ],
    tech: ['Python', 'LangGraph', 'Pinecone', 'FastAPI', 'LangSmith', 'Docker'],
    github: 'https://github.com/thamosl/IT-Support-Agent-RAG'
  },
  'deep-search': {
    title: 'Deep Search Agent',
    category: 'Multi-Agent • CoT + HITL Pydantic Structured Outputs',
    summary:
      'Multi-step research agent with Chain-of-Thought prompting, Human-in-the-Loop query refinement via Pydantic structured outputs, and Pytest-tested FastAPI endpoints.',
    highlights: [
      'Designed a multi-step LangGraph research workflow using Chain-of-Thought decomposition and parallel web synthesis.',
      'Implemented Human-in-the-Loop (HITL) query refinement backed by strict Pydantic structured outputs.',
      'Powered autonomous reasoning and synthesis with Gemini models.',
      'Exposed Pytest-verified FastAPI endpoints for reliable programmatic integration.'
    ],
    tech: ['Python', 'LangGraph', 'FastAPI', 'Pydantic', 'Gemini'],
    github: 'https://github.com/thamosl/DeepResearch_Agent'
  },
  'routing-finetune': {
    title: 'RoutingModel Fine-Tuning',
    category: 'LLM Fine-Tuning • Llama 3.2 3B (Unsloth + LoRA/PEFT)',
    summary:
      'Fine-tuned Llama 3.2 3B Instruct with Unsloth and LoRA/PEFT for deterministic, low-latency customer-service query intent routing.',
    highlights: [
      'Fine-tuned Llama 3.2 3B Instruct using Unsloth and LoRA/PEFT for memory-efficient training and fast inference.',
      'Curated intent-classification datasets to eliminate routing ambiguity across support categories.',
      'Optimized model weights for lightweight deployment as a dedicated front-door router in multi-agent pipelines.'
    ],
    tech: ['Python', 'Llama 3.2 3B', 'Unsloth', 'LoRA/PEFT', 'PyTorch', 'Hugging Face'],
    github: 'https://github.com/thamosl/RoutingModel-FineTuning'
  },
  'skincare-rag': {
    title: 'Skincare Assistant',
    category: 'Domain RAG • Grounded Recommendations',
    summary:
      'RAG-based domain assistant delivering grounded skincare routine and ingredient recommendations.',
    highlights: [
      'Built a domain-specific Retrieval-Augmented Generation pipeline for personalized skincare routine and ingredient guidance.',
      'Indexed curated dermatological and ingredient knowledge into a vector database using dense embeddings.',
      'Grounded LLM responses in retrieved context to minimize hallucinations and explain ingredient compatibility.'
    ],
    tech: ['Python', 'RAG', 'Vector DB', 'Embeddings'],
    github: 'https://github.com/thamosl/SkincareAssistant'
  },
  'aviation-ml': {
    title: 'Aviation Emission Visualizer',
    category: 'Deep Learning & IoT • LSTM + ESP32',
    summary:
      'Real-time aviation CO2 monitoring dashboard combining ESP32 IoT sensors, LSTM TensorFlow/Keras forecasting, FastAPI, Firebase, and React.',
    highlights: [
      'Streamed live air-quality and CO2 telemetry from ESP32 hardware sensors into Firebase and FastAPI.',
      'Trained an LSTM sequence model in TensorFlow/Keras to forecast short-term emission trends.',
      'Built an interactive React dashboard for real-time telemetry visualization and anomaly tracking.'
    ],
    tech: ['Python', 'TensorFlow/Keras', 'LSTM', 'ESP32', 'FastAPI', 'Firebase', 'React'],
    github: 'https://github.com/thamosl/Aviation-Emission-Visualizer'
  },
  microbert: {
    title: 'MicroBert',
    category: 'NLP & Embeddings • Compact Semantic Retrieval',
    summary:
      'Lightweight micro-level embedding model for compact semantic representation and fast vector retrieval.',
    highlights: [
      'Trained and evaluated a compact BERT-based embedding architecture optimized for low-latency semantic similarity.',
      'Reduced embedding footprint while preserving retrieval quality for resource-constrained environments.',
      'Packaged clean inference utilities for downstream vector search pipelines.'
    ],
    tech: ['Python', 'BERT', 'Embeddings', 'Transformers'],
    github: 'https://github.com/thamosl/MicroBert'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const showToast = initToast();
  initTypingEffect();
  initNavbarAndScrollSpy();
  initProjectFilters();
  initProjectModal();
  initCertModal();
  initCertificationsDrawer();
  initScrollReveal();
  initCopyEmail(showToast);
  initContactForm(showToast);
});

/**
 * Toast notification controller.
 * @returns {(message: string, duration?: number) => void}
 */
function initToast() {
  const toastEl = document.getElementById('toast');
  let hideTimer = null;

  return function showToast(message, duration = 3000) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    toastEl.setAttribute('aria-hidden', 'false');

    if (hideTimer) {
      window.clearTimeout(hideTimer);
    }

    hideTimer = window.setTimeout(() => {
      toastEl.classList.remove('show');
      toastEl.setAttribute('aria-hidden', 'true');
    }, duration);
  };
}

/**
 * Hero role typing/cursor effect on `#typed-role`.
 */
function initTypingEffect() {
  const target = document.getElementById('typed-role');
  if (!target) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    target.textContent = HERO_ROLES[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = HERO_ROLES[0].length;
  let isDeleting = false;

  target.textContent = HERO_ROLES[0];

  function tick() {
    const currentRole = HERO_ROLES[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = currentRole.slice(0, charIndex);

      if (charIndex <= 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % HERO_ROLES.length;
        window.setTimeout(tick, 350);
        return;
      }

      window.setTimeout(tick, 32);
    } else {
      charIndex += 1;
      target.textContent = currentRole.slice(0, charIndex);

      if (charIndex >= currentRole.length) {
        isDeleting = true;
        window.setTimeout(tick, 2000);
        return;
      }

      window.setTimeout(tick, 55);
    }
  }

  window.setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2200);
}

/**
 * Sticky navbar scroll state, active section scroll-spy, and mobile menu toggle.
 */
function initNavbarAndScrollSpy() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('nav-hamburger');
  const navLinksContainer = document.getElementById('nav-links');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function setMenuOpen(isOpen) {
    if (!navLinksContainer || !hamburger) return;
    navLinksContainer.classList.toggle('open', isOpen);
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  }

  if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
      const nextState = !navLinksContainer.classList.contains('open');
      setMenuOpen(nextState);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinksContainer.classList.contains('open')) {
        setMenuOpen(false);
        hamburger.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navLinksContainer.classList.contains('open') &&
        !navLinksContainer.contains(event.target) &&
        !hamburger.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  function updateScrollState() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }

    if (sections.length === 0 || navLinks.length === 0) return;

    const scrollPosition = window.scrollY + 120;
    let activeId = sections[0].id;

    for (const section of sections) {
      if (scrollPosition >= section.offsetTop) {
        activeId = section.id;
      }
    }

    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (nearBottom) {
      activeId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      link.classList.toggle('active', targetId === activeId);
    });
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
}

/**
 * Project category filter buttons (`.filter-btn`) filtering `.project-card` elements.
 */
function initProjectFilters() {
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  if (filterButtons.length === 0 || projectCards.length === 0) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = (button.dataset.filter || 'all').trim().toLowerCase();

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '')
          .trim()
          .toLowerCase()
          .split(/\s+/)
          .filter(Boolean);

        const matches = filter === 'all' || categories.includes(filter);
        card.hidden = !matches;
        card.style.display = matches ? '' : 'none';
        if (matches && card.classList.contains('reveal')) {
          card.classList.add('visible');
        }
      });
    });
  });
}

/**
 * Project detail modal (`#project-modal`) triggered by `.btn-details`.
 */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  const closeBtn = document.getElementById('modal-close');
  const categoryEl = document.getElementById('modal-category');
  const titleEl = document.getElementById('modal-title');
  const descEl = document.getElementById('modal-description');
  const highlightsEl = document.getElementById('modal-highlights');
  const techEl = document.getElementById('modal-tech');
  const githubEl = document.getElementById('modal-github');

  let lastTrigger = null;

  function openModal(projectId, triggerEl) {
    const project = PROJECTS_DATA[projectId];
    if (!project) return;

    lastTrigger = triggerEl || null;

    if (categoryEl) categoryEl.textContent = project.category;
    if (titleEl) titleEl.textContent = project.title;
    if (descEl) descEl.textContent = project.summary;

    if (highlightsEl) {
      highlightsEl.innerHTML = '';
      project.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        highlightsEl.appendChild(li);
      });
    }

    if (techEl) {
      techEl.innerHTML = '';
      project.tech.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'tech-tag';
        span.textContent = tag;
        techEl.appendChild(span);
      });
    }

    if (githubEl) {
      githubEl.href = project.github;
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeModal() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.addEventListener('click', (event) => {
    const detailsBtn = event.target.closest('.btn-details');
    if (!detailsBtn) return;

    const card = detailsBtn.closest('.project-card');
    const projectId = detailsBtn.dataset.projectId || card?.dataset.projectId;
    if (projectId) {
      openModal(projectId, detailsBtn);
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/**
 * Certificate preview modal (`#cert-modal`) triggered by `.cert-card` click or keyboard.
 */
function initCertModal() {
  const modal = document.getElementById('cert-modal');
  if (!modal) return;

  const closeBtn = document.getElementById('cert-modal-close');
  const titleEl = document.getElementById('cert-modal-title');
  const metaEl = document.getElementById('cert-modal-meta');
  const imgEl = document.getElementById('cert-modal-img');
  const verifyEl = document.getElementById('cert-modal-verify');

  let lastTrigger = null;

  function openCertModal(card) {
    const title = (card.dataset.certTitle || '').trim();
    const issuer = (card.dataset.certIssuer || '').trim();
    const date = (card.dataset.certDate || '').trim();
    const imgSrc = (card.dataset.certImg || '').trim();
    const verifyUrl = (card.dataset.certVerify || '').trim();

    lastTrigger = card;

    if (titleEl) {
      titleEl.textContent = title;
    }

    if (metaEl) {
      if (issuer && date) {
        metaEl.textContent = `${issuer} • ${date}`;
      } else {
        metaEl.textContent = issuer || date;
      }
    }

    if (imgEl) {
      imgEl.src = imgSrc;
      imgEl.alt = title ? `${title} certificate` : 'Certificate';
    }

    if (verifyEl) {
      if (verifyUrl) {
        verifyEl.href = verifyUrl;
        verifyEl.hidden = false;
      } else {
        verifyEl.removeAttribute('href');
        verifyEl.hidden = true;
      }
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeCertModal() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.addEventListener('click', (event) => {
    if (event.target.closest('a.cert-verify')) return;
    const card = event.target.closest('.cert-card');
    if (!card) return;
    openCertModal(card);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('open')) {
      closeCertModal();
      return;
    }

    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (event.target.closest('a.cert-verify')) return;

    const card = event.target.closest('.cert-card');
    if (!card) return;

    event.preventDefault();
    openCertModal(card);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeCertModal);
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeCertModal();
    }
  });
}

/**
 * Toggle drawer for all 24 certifications (`#toggle-certs-btn` & `#all-certs-drawer`).
 */
function initCertificationsDrawer() {
  const toggleBtn = document.getElementById('toggle-certs-btn');
  const drawer = document.getElementById('all-certs-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    const nextExpanded = !isExpanded;

    drawer.hidden = !nextExpanded;
    toggleBtn.setAttribute('aria-expanded', String(nextExpanded));
    toggleBtn.textContent = nextExpanded ? 'Show Less' : 'View All 24 Certifications';

    if (nextExpanded) {
      drawer.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
    }
  });
}

/**
 * Scroll reveal using IntersectionObserver with immediate above-the-fold visibility.
 */
function initScrollReveal() {
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
    return;
  }

  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewportHeight * 0.95) {
      el.classList.add('visible');
    }
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -32px 0px'
    }
  );

  revealEls.forEach((el) => {
    if (!el.classList.contains('visible')) {
      observer.observe(el);
    }
  });
}

/**
 * Copy email address (`#copy-email-btn`) with clipboard fallback and toast feedback.
 * @param {(message: string, duration?: number) => void} showToast
 */
function initCopyEmail(showToast) {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const helper = document.createElement('textarea');
        helper.value = CONTACT_EMAIL;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      showToast(`Email copied: ${CONTACT_EMAIL}`);
    } catch {
      showToast(`Please copy manually: ${CONTACT_EMAIL}`);
    }
  });
}

/**
 * Contact form validation and prefilled `mailto:` launch (`#contact-form`).
 * @param {(message: string, duration?: number) => void} showToast
 */
function initContactForm(showToast) {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = nameInput?.value.trim() || '';
    const email = emailInput?.value.trim() || '';
    const subject = subjectInput?.value.trim() || '';
    const message = messageInput?.value.trim() || '';

    if (!name || !email || !subject || !message) {
      showToast('Please fill in all fields before sending.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showToast('Please enter a valid email address.');
      emailInput?.focus();
      return;
    }

    const body = `Hi Thamotharan,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    form.reset();
    showToast('Opening your email client with the prefilled message.');
  });
}
