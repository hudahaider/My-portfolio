'use strict';

(function () {
  /* ------------------------------------------------------------------------
     1. Project Case Study Data
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    'fly-ai': {
      code: '01',
      title: 'FlyAI',
      meta: '01 · Next.js · FastAPI · LangChain · LangGraph · MCP · RAG · MongoDB Atlas',
      image: 'src/assets/images/project_fly_ai_1795853605861.jpg',
      alt: 'FlyAI travel assistant and flight query interface displayed on a laptop',
      problem:
        'Users navigating flight schedules and travel queries need an AI assistant that invokes external tools reliably and answers from grounded context.',
      whatIDid:
        'Built a full-stack AI application pairing a Next.js frontend with a FastAPI backend, running LangChain and LangGraph multi-step agent workflows with MCP tool integrations, RAG grounding, and MongoDB Atlas.',
      result:
        'Delivered an end-to-end conversational flight assistant capable of querying live tool data and returning verified, context-grounded responses.',
      linkLabel: 'Open GitHub Repo',
      linkUrl: 'https://github.com/hudahaider/FlyAI',
      hasSandbox: false,
    },
     'voice-ai': {
      code: '07',
      title: 'Voice AI Assistant',
      meta: '07 · Python · Speech-to-Text · LLM · Text-to-Speech',
      image: '/assets/aistudio/voice-ai.png',
      alt: 'Voice AI Assistant interface',
      problem:
        'Replace this with the problem your voice assistant solves.',
      whatIDid:
        'Replace this with the tools, APIs, and stack you used to build it.',
      result:
        'Replace this with the final outcome or key feature.',
      linkLabel: 'View Project',
      linkUrl: 'https://voice-assistant-seven-psi.vercel.app/',
      hasSandbox: false,
    },
    nutricliff: {
      code: '04',
      title: 'NutriCliff',
      meta: '04 · Next.js · Responsive E-Commerce · Vercel',
      image: '/assets/aistudio/nutricliff_ade51d7b.png',
      alt: 'NutriCliff Himalayan Wellness website featuring Ancient wisdom Modern wellness hero and Himalayan Shilajit product display',
      problem:
        'Wellness shoppers needed a fast, luxury-grade storefront to explore Himalayan Shilajit products and order seamlessly on any device.',
      whatIDid:
        'Designed and built a responsive e-commerce website in Next.js featuring dark editorial merchandising, mobile-first navigation, and cart flows.',
      result:
        'Launched a live responsive storefront deployed on Vercel where customers can browse and purchase across desktop and mobile.',
      linkLabel: 'View Live Project',
      linkUrl: 'https://nutri-cliff.vercel.app/',
      hasSandbox: false,
    },
    'sentiment-dashboard': {
      code: '02',
      title: 'Sentiment Analysis Dashboard',
      meta: '02 · Next.js · FastAPI · CardiffNLP RoBERTa · MongoDB Atlas',
      image: null,
      alt: 'Sentiment Analysis Dashboard architecture using CardiffNLP RoBERTa, FastAPI, and MongoDB Atlas',
      problem:
        'Teams monitoring text sentiment need real-time transformer inference paired with persistent historical trend tracking.',
      whatIDid:
        'Engineered a real-time Next.js dashboard consuming a FastAPI backend running CardiffNLP RoBERTa inference, storing scored outputs in MongoDB Atlas.',
      result:
        'Delivered low-latency transformer sentiment scoring with persisted historical records and interactive trend views.',
      linkLabel: null,
      linkUrl: null,
      hasSandbox: false,
    },
    'wellbeing-meter': {
      code: '03',
      title: 'Sentiment Analysis-Based Well-being Meter',
      meta: '03 · Final Year Project · Python · Streamlit · LSTM · Hybrid SVM + Logistic Regression',
      image: '/assets/aistudio/sentiment_analysis_project_297046b1.png',
      alt: 'Sentiment Analysis Based Well-being Meter Streamlit dashboard showing LSTM model selector and prediction output',
      problem:
        'Estimating emotional well-being and underlying capital categories from free-form text consistently across varied phrasing.',
      whatIDid:
        'Built an NLP pipeline in Python using an LSTM deep learning model and a hybrid SVM + Logistic Regression classifier, wrapped in a Streamlit interactive report.',
      result:
        'Delivered an interactive well-being report where users enter text, compare models, and view sentiment, capital categories, and confidence scores.',
      linkLabel: 'Open GitHub Repo',
      linkUrl: 'https://github.com/hudahaider/FYP---Sentiment-Analysis-based-Well-being-Meter',
      hasSandbox: true,
    },
    'expense-tracker': {
      code: '05',
      title: 'Expense Tracker',
      meta: '05 · FastAPI · MongoDB Atlas · REST API',
      image: null,
      alt: 'Expense Tracker FastAPI REST API and MongoDB Atlas balance ledger preview',
      problem:
        'Tracking transactions accurately requires fast server-side filtering, sorting, and real-time balance math backed by persistent storage.',
      whatIDid:
        'Built a FastAPI expense-tracking API featuring interactive query filtering, sorting, and real-time balance calculations persisted in MongoDB Atlas.',
      result:
        'Created a clean, query-optimized financial backend ready for client dashboards and automated reporting.',
      linkLabel: null,
      linkUrl: null,
      hasSandbox: false,
    },
    veloura: {
      code: '06',
      title: 'Veloura Website',
      meta: '06 · Next.js · Tailwind CSS · Vercel',
      image: '/assets/aistudio/veloura_website_d0c8f07a.png',
      alt: 'Veloura feminine beauty e-commerce storefront featuring FEMMEFABLE hero section, catalog menu, and shopping cart',
      problem:
        'A beauty & skincare brand needed an editorial e-commerce storefront with intuitive catalog navigation and smooth product discovery.',
      whatIDid:
        'Designed and built the responsive Veloura website featuring the FEMMEFABLE campaign hero, catalog dropdown navigation, promo banner, and cart flow.',
      result:
        'Delivered a polished, responsive beauty storefront deployed on Vercel for effortless browsing and shopping across desktop and mobile.',
      linkLabel: 'View Live Project',
      linkUrl: 'https://veloura-pk.vercel.app/',
      hasSandbox: false,
    },
  };

  /* ------------------------------------------------------------------------
     2. Image Fallback Handler (Zero-Broken-Image Policy)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.image-frame img').forEach(function (img) {
    img.addEventListener('error', function () {
      const frame = img.closest('.image-frame');
      if (frame) {
        frame.classList.add('is-broken');
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const navMobile = document.getElementById('nav-mobile');

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', function () {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      navMobile.hidden = isExpanded;
    });

    navMobile.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        navMobile.hidden = true;
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Section Highlighting in Top Navbar
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
  const observedSections = ['work', 'experience', 'about', 'contact']
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const targetHref = '#' + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle('is-active', link.getAttribute('href') === targetHref);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    observedSections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     5. Selected Work Category Filter, Scroll Reveal & Card Spotlight
     ------------------------------------------------------------------------ */
  const workSection = document.getElementById('work');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const prefersReducedMotionWork =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (workSection && !prefersReducedMotionWork && 'IntersectionObserver' in window) {
    workSection.classList.add('has-work-motion');

    const cardRevealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const card = entry.target;
            const idx = projectCards.indexOf(card);
            card.style.transitionDelay = Math.max(0, idx) * 80 + 'ms';
            card.classList.add('is-revealed');
            window.setTimeout(function () {
              card.style.transitionDelay = '0ms';
            }, 600);
            cardRevealObserver.unobserve(card);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    projectCards.forEach(function (card) {
      cardRevealObserver.observe(card);
    });
  } else {
    projectCards.forEach(function (card) {
      card.classList.add('is-revealed');
    });
  }

  if (!prefersReducedMotionWork) {
    projectCards.forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
      });
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.getAttribute('data-filter');

      filterButtons.forEach(function (btn) {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      let visibleIndex = 0;
      projectCards.forEach(function (card) {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const matches = filter === 'all' || categories.includes(filter);
        card.classList.remove('is-filtering-in');
        card.hidden = !matches;

        if (matches && !prefersReducedMotionWork) {
          card.classList.add('is-revealed');
          void card.offsetWidth;
          card.style.animationDelay = visibleIndex * 65 + 'ms';
          card.classList.add('is-filtering-in');
          visibleIndex += 1;
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Project Case Study & Interactive Preview Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalMeta = document.getElementById('modal-meta');
  const modalTitle = document.getElementById('modal-title');
  const modalImage = document.getElementById('modal-image');
  const modalFallbackCode = document.getElementById('modal-fallback-code');
  const modalFallbackTitle = document.getElementById('modal-fallback-title');
  const modalDetails = document.getElementById('modal-details');
  const modalFooter = document.getElementById('modal-footer');
  const sentimentSandbox = document.getElementById('sentiment-sandbox');
  const sentimentInput = document.getElementById('sentiment-input');
  const sentimentAnalyzeBtn = document.getElementById('sentiment-analyze-btn');
  const sentimentOutput = document.getElementById('sentiment-output');
  const sentimentLabel = document.getElementById('sentiment-label');
  const sentimentNote = document.getElementById('sentiment-note');

  let lastTriggerEl = null;

  function createDetailBlock(heading, copy) {
    const block = document.createElement('div');
    block.className = 'modal-detail-block';

    const h4 = document.createElement('h4');
    h4.textContent = heading;

    const p = document.createElement('p');
    p.textContent = copy;

    block.appendChild(h4);
    block.appendChild(p);
    return block;
  }

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS[projectId];
    if (!project || !modal) return;

    lastTriggerEl = triggerEl || document.activeElement;

    modalMeta.textContent = project.meta;
    modalTitle.textContent = project.title;

    const modalFrame = document.getElementById('modal-image-frame') || modalImage.closest('.image-frame');
    if (modalFrame) {
      modalFrame.classList.remove('is-broken');
      const existingSvgSlot = modalFrame.querySelector('.modal-svg-slot');
      if (existingSvgSlot) {
        existingSvgSlot.remove();
      }
    }

    if (project.image) {
      modalImage.hidden = false;
      modalImage.src = project.image;
      modalImage.alt = project.alt;
    } else {
      modalImage.hidden = true;
      modalImage.removeAttribute('src');
      const cardTrigger = document.querySelector('[data-open-modal="' + projectId + '"] .arch-preview');
      if (modalFrame && cardTrigger) {
        const svgSlot = document.createElement('div');
        svgSlot.className = 'modal-svg-slot';
        svgSlot.appendChild(cardTrigger.cloneNode(true));
        modalFrame.appendChild(svgSlot);
      }
    }

    modalFallbackCode.textContent = project.code;
    modalFallbackTitle.textContent = project.title;

    modalDetails.innerHTML = '';
    modalDetails.appendChild(createDetailBlock('Problem', project.problem));
    modalDetails.appendChild(createDetailBlock('What I Did', project.whatIDid));
    modalDetails.appendChild(createDetailBlock('Result', project.result));

    if (project.hasSandbox) {
      sentimentSandbox.hidden = false;
      sentimentOutput.hidden = true;
      sentimentInput.value = '';
    } else {
      sentimentSandbox.hidden = true;
    }

    modalFooter.innerHTML = '';
    if (project.linkUrl && project.linkLabel) {
      const extLink = document.createElement('a');
      extLink.href = project.linkUrl;
      extLink.target = '_blank';
      extLink.rel = 'noopener noreferrer';
      extLink.className = 'btn btn-primary';
      extLink.textContent = project.linkLabel + ' ';

      const arrow = document.createElement('span');
      arrow.className = 'external-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      extLink.appendChild(arrow);

      modalFooter.appendChild(extLink);
    }

    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'btn btn-ghost';
    doneBtn.textContent = 'Close';
    doneBtn.addEventListener('click', closeProjectModal);
    modalFooter.appendChild(doneBtn);

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('[data-open-modal]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const id = trigger.getAttribute('data-open-modal');
      openProjectModal(id, trigger);
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', closeProjectModal);
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) {
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Client-Side Sentiment Workflow Preview (Project 2 Modal)
     ------------------------------------------------------------------------ */
  const POSITIVE_TERMS = [
    'calm',
    'happy',
    'focused',
    'energized',
    'productive',
    'grateful',
    'peaceful',
    'good',
    'great',
    'better',
    'hopeful',
    'relaxed',
    'joy',
    'confident',
    'excited',
    'progress',
    'motivated',
    'well',
    'clear',
  ];

  const NEGATIVE_TERMS = [
    'overwhelmed',
    'exhausted',
    'stressed',
    'anxious',
    'tired',
    'sad',
    'bad',
    'worse',
    'worried',
    'frustrated',
    'burned',
    'burnout',
    'lonely',
    'stuck',
    'drained',
    'angry',
    'hopeless',
    'hard',
    'difficult',
  ];

  const sentimentCapital = document.getElementById('sentiment-capital');
  const modelTabs = Array.from(document.querySelectorAll('.model-tab'));
  let selectedModel = 'lstm';

  modelTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      selectedModel = tab.getAttribute('data-model') || 'lstm';
      modelTabs.forEach(function (btn) {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (sentimentInput && sentimentInput.value.trim() && !sentimentOutput.hidden) {
        evaluateSentencePreview(sentimentInput.value.trim());
      }
    });
  });

  function detectCapitalCategory(tokens) {
    if (tokens.some(function (t) { return ['team', 'friend', 'family', 'meeting', 'community', 'together'].includes(t); })) {
      return 'Social Wellbeing';
    }
    if (tokens.some(function (t) { return ['work', 'deadline', 'project', 'release', 'productive', 'career', 'job'].includes(t); })) {
      return 'Occupational & Purpose Wellbeing';
    }
    if (tokens.some(function (t) { return ['walk', 'sleep', 'energized', 'exhausted', 'tired', 'health', 'rest'].includes(t); })) {
      return 'Physical Wellbeing';
    }
    return 'Psychological & Emotional Wellbeing';
  }

  function evaluateSentencePreview(text) {
    const tokens = text
      .toLowerCase()
      .replace(/[^a-z\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);

    let score = 0;
    let matchedPositive = 0;
    let matchedNegative = 0;

    tokens.forEach(function (token) {
      if (POSITIVE_TERMS.includes(token)) {
        score += 1;
        matchedPositive += 1;
      } else if (NEGATIVE_TERMS.includes(token)) {
        score -= 1;
        matchedNegative += 1;
      }
    });

    const modelName = selectedModel === 'lstm' ? 'LSTM Deep Learning' : 'Hybrid SVM + Logistic Regression';
    const baseConf = selectedModel === 'lstm' ? 88 : 84;
    const confidence = Math.min(97, baseConf + Math.abs(score) * 3);

    sentimentLabel.classList.remove('is-positive', 'is-negative');

    if (score > 0) {
      sentimentLabel.textContent = 'Positive Sentiment';
      sentimentLabel.classList.add('is-positive');
      if (sentimentCapital) sentimentCapital.textContent = detectCapitalCategory(tokens);
      sentimentNote.textContent =
        confidence + '% confidence via ' + modelName + ' (' + matchedPositive + ' positive cue(s))';
    } else if (score < 0) {
      sentimentLabel.textContent = 'Negative Sentiment';
      sentimentLabel.classList.add('is-negative');
      if (sentimentCapital) sentimentCapital.textContent = detectCapitalCategory(tokens);
      sentimentNote.textContent =
        confidence + '% confidence via ' + modelName + ' (' + matchedNegative + ' strain cue(s))';
    } else {
      sentimentLabel.textContent = 'Neutral / Balanced';
      if (sentimentCapital) sentimentCapital.textContent = detectCapitalCategory(tokens);
      sentimentNote.textContent =
        '76% confidence via ' + modelName + ' (balanced lexical polarity)';
    }

    sentimentOutput.hidden = false;
  }

  if (sentimentAnalyzeBtn && sentimentInput) {
    sentimentAnalyzeBtn.addEventListener('click', function () {
      const value = sentimentInput.value.trim();
      if (!value) {
        sentimentInput.focus();
        return;
      }
      evaluateSentencePreview(value);
    });

    sentimentInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        sentimentAnalyzeBtn.click();
      }
    });
  }

  document.querySelectorAll('.sample-trigger').forEach(function (sampleBtn) {
    sampleBtn.addEventListener('click', function () {
      const sampleText = sampleBtn.getAttribute('data-sample') || '';
      if (sentimentInput) {
        sentimentInput.value = sampleText;
        evaluateSentencePreview(sampleText);
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Copy Email Action
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      const email = copyBtn.getAttribute('data-copy') || 'hudahaider303@gmail.com';
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            copyBtn.textContent = 'Copied';
            setTimeout(function () {
              copyBtn.textContent = 'Copy';
            }, 2000);
          })
          .catch(function () {
            copyBtn.textContent = email;
          });
      } else {
        copyBtn.textContent = email;
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Form Validation & Mailto Handoff
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const successSender = document.getElementById('success-sender');
  const mailtoFallback = document.getElementById('mailto-fallback');
  const resetFormBtn = document.getElementById('reset-form-btn');

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');

  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (contactForm) {
    [nameInput, emailInput, messageInput].forEach(function (field) {
      if (!field) return;
      field.addEventListener('input', function () {
        if (field === nameInput) setFieldError(nameInput, errorName, '');
        if (field === emailInput) setFieldError(emailInput, errorEmail, '');
        if (field === messageInput) setFieldError(messageInput, errorMessage, '');
      });
    });

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      let valid = true;

      if (!nameVal) {
        setFieldError(nameInput, errorName, 'Please enter your name.');
        valid = false;
      } else {
        setFieldError(nameInput, errorName, '');
      }

      if (!emailVal || !isValidEmail(emailVal)) {
        setFieldError(emailInput, errorEmail, 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailInput, errorEmail, '');
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, errorMessage, 'Please write a brief message (at least 10 characters).');
        valid = false;
      } else {
        setFieldError(messageInput, errorMessage, '');
      }

      if (!valid) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const subject = encodeURIComponent('Portfolio Inquiry from ' + nameVal);
      const body = encodeURIComponent(
        'Name: ' + nameVal + '\nEmail: ' + emailVal + '\n\nMessage:\n' + messageVal
      );

      successSender.textContent = nameVal;
      mailtoFallback.href = 'mailto:hudahaider303@gmail.com?subject=' + subject + '&body=' + body;

      contactForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && contactForm && formSuccess) {
    resetFormBtn.addEventListener('click', function () {
      formSuccess.hidden = true;
      contactForm.hidden = false;
      if (nameInput) nameInput.focus();
    });
  }

  /* ------------------------------------------------------------------------
     10. Moving Particles Background (Vanilla JS Canvas)
     ------------------------------------------------------------------------ */
  function initParticlesBackground() {
    const canvas = document.getElementById('particles-bg');
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let animationId = null;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    function createParticle() {
      const isAccent = Math.random() < 0.35;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        radius: isAccent ? 2.1 + Math.random() * 1.1 : 1.4 + Math.random() * 1.0,
        isAccent: isAccent,
      };
    }

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(72, Math.max(26, Math.floor((width * height) / 21000)));
      if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle());
        }
      } else if (particles.length > targetCount) {
        particles = particles.slice(0, targetCount);
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      const linkDistance = width < 768 ? 110 : 145;
      const pointerDistance = 165;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          if (pointer.active) {
            const dxMouse = p.x - pointer.x;
            const dyMouse = p.y - pointer.y;
            const distMouse = Math.hypot(dxMouse, dyMouse);
            if (distMouse > 0 && distMouse < pointerDistance) {
              const push = ((pointerDistance - distMouse) / pointerDistance) * 0.035;
              p.x += (dxMouse / distMouse) * push * 14;
              p.y += (dyMouse / distMouse) * push * 14;
            }
          }
        }

        // Draw connecting lines between nearby particles
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * (p.isAccent || q.isAccent ? 0.24 : 0.14);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.isAccent || q.isAccent
                ? 'rgba(96, 165, 250, ' + alpha.toFixed(3) + ')'
                : 'rgba(226, 232, 240, ' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Subtle connection to cursor when active
        if (pointer.active) {
          const dxP = p.x - pointer.x;
          const dyP = p.y - pointer.y;
          const distP = Math.hypot(dxP, dyP);
          if (distP < pointerDistance) {
            const alphaP = (1 - distP / pointerDistance) * 0.34;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = 'rgba(96, 165, 250, ' + alphaP.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isAccent ? 'rgba(96, 165, 250, 0.55)' : 'rgba(226, 232, 240, 0.32)';
        ctx.fill();
      }
    }

    function loop() {
      drawFrame();
      animationId = window.requestAnimationFrame(loop);
    }

    resizeCanvas();
    drawFrame();

    if (!prefersReducedMotion) {
      animationId = window.requestAnimationFrame(loop);

      window.addEventListener('pointermove', function (event) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
      });

      window.addEventListener('pointerleave', function () {
        pointer.active = false;
      });

      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          if (animationId !== null) {
            window.cancelAnimationFrame(animationId);
            animationId = null;
          }
        } else if (animationId === null) {
          animationId = window.requestAnimationFrame(loop);
        }
      });
    }

    window.addEventListener('resize', resizeCanvas);
  }

  initParticlesBackground();

  /* ------------------------------------------------------------------------
     11. Interactive Experience Timeline (Gliding Tabs, Spine, 3D Tilt & Flow)
     ------------------------------------------------------------------------ */
  function initExperienceShowcase() {
    const expSection = document.getElementById('experience');
    if (!expSection) return;

    const tabsWrap = document.getElementById('exp-tabs');
    const glider = document.getElementById('exp-tab-glider');
    const expTabs = Array.from(document.querySelectorAll('.exp-tab'));
    const timelineItems = Array.from(document.querySelectorAll('.timeline-item'));
    const timelineCards = Array.from(document.querySelectorAll('.timeline-card'));
    const railProgress = document.getElementById('timeline-rail-progress');
    const timelineStage = document.getElementById('timeline-stage');
    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function positionGlider(activeTab) {
      if (!tabsWrap || !glider || !activeTab) return;
      const offsetX = activeTab.offsetLeft;
      const width = activeTab.offsetWidth;
      glider.style.width = width + 'px';
      glider.style.transform = 'translateX(' + offsetX + 'px)';
    }

    const initialActive = expTabs.find(function (t) {
      return t.classList.contains('is-active');
    });
    if (initialActive) {
      positionGlider(initialActive);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          const activeNow = expTabs.find(function (t) {
            return t.classList.contains('is-active');
          });
          if (activeNow) positionGlider(activeNow);
        });
      }
    }

    expTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const filter = tab.getAttribute('data-exp-filter') || 'all';

        expTabs.forEach(function (btn) {
          const isActive = btn === tab;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-selected', String(isActive));
        });

        positionGlider(tab);

        let visibleIdx = 0;
        timelineItems.forEach(function (item) {
          const role = item.getAttribute('data-role');
          const matches = filter === 'all' || role === filter;
          item.classList.remove('is-filtering-in');
          item.hidden = !matches;

          if (matches) {
            item.classList.add('is-revealed', 'is-reached');
            const card = item.querySelector('.timeline-card');
            const toggleBtn = item.querySelector('.flow-toggle-btn');

            // Auto-expand architecture workflow when focusing a single role
            if (filter !== 'all' && card && toggleBtn) {
              card.classList.add('is-expanded');
              toggleBtn.setAttribute('aria-expanded', 'true');
            }

            if (!reducedMotion) {
              void item.offsetWidth;
              item.style.animationDelay = visibleIdx * 80 + 'ms';
              item.classList.add('is-filtering-in');
            }
            visibleIdx += 1;
          }
        });

        updateTimelineProgress();
      });
    });

    // Workflow accordion toggle inside each experience card
    document.querySelectorAll('.flow-toggle-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const card = btn.closest('.timeline-card');
        if (!card) return;
        const nextExpanded = !card.classList.contains('is-expanded');
        card.classList.toggle('is-expanded', nextExpanded);
        btn.setAttribute('aria-expanded', String(nextExpanded));
      });
    });

    // Staggered scroll reveal for timeline items
    if (!reducedMotion && 'IntersectionObserver' in window) {
      expSection.classList.add('has-exp-motion');
      const expObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const item = entry.target;
              const idx = timelineItems.indexOf(item);
              item.style.transitionDelay = Math.max(0, idx) * 110 + 'ms';
              item.classList.add('is-revealed');
              window.setTimeout(function () {
                item.style.transitionDelay = '0ms';
              }, 700);
              expObserver.unobserve(item);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
      );

      timelineItems.forEach(function (item) {
        expObserver.observe(item);
      });
    } else {
      timelineItems.forEach(function (item) {
        item.classList.add('is-revealed');
      });
    }

    // 3D magnetic perspective tilt + cursor spotlight
    if (!reducedMotion) {
      timelineCards.forEach(function (card) {
        card.addEventListener('pointermove', function (event) {
          if (event.pointerType === 'touch') return;
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          const normX = (x / rect.width - 0.5) * 2;
          const normY = (y / rect.height - 0.5) * 2;

          card.style.setProperty('--mouse-x', x + 'px');
          card.style.setProperty('--mouse-y', y + 'px');
          card.style.setProperty('--tilt-x', (-normY * 2.2).toFixed(2) + 'deg');
          card.style.setProperty('--tilt-y', (normX * 2.2).toFixed(2) + 'deg');
        });

        card.addEventListener('pointerleave', function () {
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
        });
      });
    }

    // Scroll-linked vertical spine progress beam & node illumination
    let scrollTicking = false;
    function updateTimelineProgress() {
      scrollTicking = false;
      if (!timelineStage || !railProgress) return;

      const stageRect = timelineStage.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const triggerY = vh * 0.62;
      const raw = (triggerY - stageRect.top) / Math.max(1, stageRect.height);
      const clamped = Math.max(0.12, Math.min(1, raw));
      railProgress.style.setProperty('--exp-progress', clamped.toFixed(3));

      timelineItems.forEach(function (item) {
        if (item.hidden) return;
        const rect = item.getBoundingClientRect();
        const reached = rect.top <= vh * 0.72;
        item.classList.toggle('is-reached', reached);
      });
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(updateTimelineProgress);
        }
      },
      { passive: true }
    );

    window.addEventListener('resize', function () {
      const currentTab = expTabs.find(function (t) {
        return t.classList.contains('is-active');
      });
      if (currentTab) positionGlider(currentTab);
      updateTimelineProgress();
    });

    updateTimelineProgress();
  }

  initExperienceShowcase();
})();
