/* ==========================================================================
   SRINU SUNKARA PHOTOGRAPHY
   Shared Multi-Page Interactions
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Sticky Header Elevation & Mobile Drawer */
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');

  if (header) {
    window.addEventListener(
      'scroll',
      () => {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      },
      { passive: true }
    );
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* 2. Scroll Reveal Observer */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* 3. Home: Press Bar Interactive Citations */
  const pressBtns = document.querySelectorAll('.press-logo-btn');
  const pressDrawer = document.querySelector('.press-quote-drawer');
  const pressQuoteText = document.querySelector('#press-quote-text');

  if (pressBtns.length && pressDrawer && pressQuoteText) {
    pressBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const wasActive = btn.classList.contains('is-active');
        pressBtns.forEach((b) => b.classList.remove('is-active'));

        if (wasActive) {
          pressDrawer.classList.remove('is-open');
        } else {
          btn.classList.add('is-active');
          pressQuoteText.textContent = btn.dataset.quote || '';
          pressDrawer.classList.add('is-open');
        }
      });
    });
  }

  /* 4. Home: Love Notes Testimonial Carousel */
  const loveNotes = [
    {
      quote:
        '“Srinu has an extraordinary stillness about him. Looking through our 35mm film gallery feels like stepping right back into the warmth, laughter, and quiet tears of our Hudson Valley weekend.”',
      author: 'CLAIRE & JULIAN — HUDSON VALLEY, NY',
    },
    {
      quote:
        '“Every single frame looks like a museum print. We barely noticed the camera all afternoon, yet Srinu Sunkara Photography captured glances between our parents and friends that we will treasure forever.”',
      author: 'ELENA & MARCUS — BIG SUR, CA',
    },
    {
      quote:
        '“From our initial consultation to unboxing our linen heirloom album, the experience felt effortless, intentional, and deeply personal. Truly the finest decision of our wedding.”',
      author: 'SOPHIE & DANIEL — LAKE COMO, ITALY',
    },
    {
      quote:
        '“We wanted luminous, true-to-life color imagery without stiff posing. Srinu Sunkara Photography delivered poetry on film—honest, radiant, and completely timeless.”',
      author: 'HANNAH & THEO — NEW YORK CITY, NY',
    },
  ];

  const quoteEl = document.querySelector('#love-note-quote');
  const authorEl = document.querySelector('#love-note-author');
  const prevBtn = document.querySelector('#love-note-prev');
  const nextBtn = document.querySelector('#love-note-next');
  const dotsWrap = document.querySelector('#love-note-dots');

  if (quoteEl && authorEl && prevBtn && nextBtn && dotsWrap) {
    let activeIdx = 0;

    const renderDots = () => {
      dotsWrap.innerHTML = '';
      loveNotes.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (idx === activeIdx ? ' is-active' : '');
        dot.setAttribute('aria-label', `Show love note ${idx + 1}`);
        dot.addEventListener('click', () => {
          activeIdx = idx;
          updateSlide();
        });
        dotsWrap.appendChild(dot);
      });
    };

    const updateSlide = () => {
      const slide = document.querySelector('.love-note-slide');
      if (slide) slide.style.opacity = '0.25';
      setTimeout(() => {
        quoteEl.textContent = loveNotes[activeIdx].quote;
        authorEl.textContent = loveNotes[activeIdx].author;
        renderDots();
        if (slide) slide.style.opacity = '1';
      }, 140);
    };

    prevBtn.addEventListener('click', () => {
      activeIdx = (activeIdx - 1 + loveNotes.length) % loveNotes.length;
      updateSlide();
    });

    nextBtn.addEventListener('click', () => {
      activeIdx = (activeIdx + 1) % loveNotes.length;
      updateSlide();
    });

    renderDots();
  }

  /* 5. Home: How Booking Works Expandable Steps */
  document.querySelectorAll('.step-row').forEach((row) => {
    row.addEventListener('click', () => {
      row.classList.toggle('is-open');
    });
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        row.classList.toggle('is-open');
      }
    });
  });

  /* 6. About Page: Craft Tabs */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  if (tabBtns.length && tabPanels.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        tabBtns.forEach((b) => b.classList.remove('is-active'));
        tabPanels.forEach((p) => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        const activePanel = document.getElementById(target);
        if (activePanel) activePanel.classList.add('is-active');
      });
    });
  }

  /* 7. Services Page: FAQ Accordion */
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* 8. Portfolio Page: Category Filter + Lightbox */
  const filterBtns = document.querySelectorAll('[data-filter-group="portfolio"] .filter-btn');
  const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));

  if (filterBtns.length && portfolioItems.length) {
    const applyPortfolioFilter = (cat) => {
      filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.filter === cat));
      portfolioItems.forEach((item) => {
        const match = cat === 'all' || item.dataset.category === cat;
        item.classList.toggle('is-hidden', !match);
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyPortfolioFilter(btn.dataset.filter));
    });

    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category');
    if (catParam) applyPortfolioFilter(catParam.toLowerCase());
  }

  /* Shared Editorial Lightbox (works on Home Strip & Portfolio) */
  const lightboxModal = document.getElementById('editorial-lightbox');
  const lightboxTriggers = Array.from(document.querySelectorAll('[data-lightbox]'));

  if (lightboxModal && lightboxTriggers.length) {
    const lbImg = lightboxModal.querySelector('#lb-img');
    const lbEyebrow = lightboxModal.querySelector('#lb-eyebrow');
    const lbTitle = lightboxModal.querySelector('#lb-title');
    const lbDesc = lightboxModal.querySelector('#lb-desc');
    const lbVenue = lightboxModal.querySelector('#lb-venue');
    const lbFilm = lightboxModal.querySelector('#lb-film');
    const lbBookLink = lightboxModal.querySelector('#lb-book-link');
    const lbPrev = lightboxModal.querySelector('#lb-prev');
    const lbNext = lightboxModal.querySelector('#lb-next');
    const lbClose = lightboxModal.querySelector('.modal-close');

    let currentList = lightboxTriggers;
    let currentIndex = 0;

    const showLightboxItem = (idx) => {
      const el = currentList[idx];
      if (!el) return;
      lbImg.src = el.dataset.img || el.querySelector('img')?.src || '';
      lbImg.alt = el.dataset.title || 'Srinu Sunkara Fine Art Photograph';
      lbEyebrow.textContent = el.dataset.categoryLabel || 'Fine Art Story';
      lbTitle.textContent = el.dataset.title || '';
      lbDesc.textContent = el.dataset.desc || '';
      if (lbVenue) lbVenue.textContent = el.dataset.venue || 'New York Studio Archive';
      if (lbFilm) lbFilm.textContent = el.dataset.film || '35mm & Medium Format Kodak Portra 400';
      if (lbBookLink) {
        const service = el.dataset.service || 'Weddings';
        lbBookLink.href = `contact.html?service=${encodeURIComponent(service)}`;
      }
    };

    const openModal = (trigger) => {
      currentList = lightboxTriggers.filter((t) => !t.classList.contains('is-hidden'));
      currentIndex = Math.max(0, currentList.indexOf(trigger));
      showLightboxItem(currentIndex);
      lightboxModal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
      lightboxModal.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    lightboxTriggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(trigger);
      });
    });

    if (lbPrev) {
      lbPrev.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + currentList.length) % currentList.length;
        showLightboxItem(currentIndex);
      });
    }

    if (lbNext) {
      lbNext.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % currentList.length;
        showLightboxItem(currentIndex);
      });
    }

    if (lbClose) lbClose.addEventListener('click', closeModal);
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (!lightboxModal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft' && lbPrev) lbPrev.click();
      if (e.key === 'ArrowRight' && lbNext) lbNext.click();
    });
  }

  /* 9. Blog Page: Category Filter + Article Reader Modal */
  const blogFilterBtns = document.querySelectorAll('[data-filter-group="blog"] .filter-btn');
  const blogCards = document.querySelectorAll('.blog-card');

  if (blogFilterBtns.length && blogCards.length) {
    blogFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.filter;
        blogFilterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        blogCards.forEach((card) => {
          const match = cat === 'all' || card.dataset.category === cat;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  const articleModal = document.getElementById('article-modal');
  const articleTriggers = document.querySelectorAll('[data-article-id]');
  const articlesData = {
    '1': {
      eyebrow: 'REAL WEDDINGS  •  6 MIN READ',
      title: 'Why 35mm Color Film Still Defines Modern Wedding Storytelling',
      img: 'assets/images/love-notes-bg.jpg',
      paragraphs: [
        'Digital sensors record every detail with clinical sharpness, yet the moments couples return to decades later are rarely about sharpness—they are about luminous skin tones, rich natural color, and the quiet vulnerability between two people.',
        'When we load Kodak Portra 400 or Portra 800 into a Leica M6 on a wedding morning, we slow down. Thirty-six frames per roll teaches both photographer and couple to breathe into each scene rather than rushing through a checklist.',
        'Natural color film honors every detail of your celebration: golden-hour warmth across stone, lush botanical florals, and the unscripted joy of an outdoor ceremony.',
      ],
    },
    '2': {
      eyebrow: 'PLANNING & LIGHT  •  5 MIN READ',
      title: 'Designing Your Wedding Timeline Around Natural Golden & Blue Hour Light',
      img: 'assets/images/hero-wide.jpg',
      paragraphs: [
        'Light is the silent architect of every fine-art photograph. Rather than scheduling portraits at noon under harsh overhead sun, we partner with your planner months before the celebration to align ceremony timing with gentle directional light.',
        'A 25-minute sunset walk away from the reception does more than yield luminous portraits—it offers newlyweds their first quiet breath together as married partners before returning to candlelit toasts.',
      ],
    },
    '3': {
      eyebrow: 'FILM NOTES  •  4 MIN READ',
      title: 'Coastal Elopements: Packing Light for Big Sur & Amalfi Cliffs',
      img: 'assets/images/gallery-2.jpg',
      paragraphs: [
        'Elopements allow you to strip away production and follow landscape and weather. On windswept coastal bluffs, embracing movement—a silk veil catching sea air, bare feet on warm stone—creates photographs that feel alive.',
        'We pack two medium-format Pentax 645 bodies, a Leica rangefinder, and twenty rolls of hand-inspected film so every transition from misty morning vows to twilight champagne is effortless.',
      ],
    },
    '4': {
      eyebrow: 'REAL WEDDINGS  •  5 MIN READ',
      title: 'The Architecture of Quiet Portraiture in Historic New York Venues',
      img: 'assets/images/gallery-1.jpg',
      paragraphs: [
        'From limestone courtyards on the Upper East Side to sunlit SoHo lofts, New York venues carry a natural gravitas. We use architectural symmetry, columns, and doorways to frame couples with editorial restraint.',
        'Our direction is gentle and conversational—never stiffly posed—allowing classic proportions to elevate authentic connection.',
      ],
    },
  };

  if (articleModal && articleTriggers.length) {
    const arEyebrow = articleModal.querySelector('#ar-eyebrow');
    const arTitle = articleModal.querySelector('#ar-title');
    const arImg = articleModal.querySelector('#ar-img');
    const arProse = articleModal.querySelector('#ar-prose');
    const arClose = articleModal.querySelector('.modal-close');

    const closeArticle = () => {
      articleModal.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    articleTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const data = articlesData[btn.dataset.articleId];
        if (!data) return;
        arEyebrow.textContent = data.eyebrow;
        arTitle.textContent = data.title;
        arImg.src = data.img;
        arImg.alt = data.title;
        arProse.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join('');
        articleModal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    if (arClose) arClose.addEventListener('click', closeArticle);
    articleModal.addEventListener('click', (e) => {
      if (e.target === articleModal) closeArticle();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && articleModal.classList.contains('is-open')) closeArticle();
    });
  }

  /* 9b. Blog Page: Continuous YouTube Film Switcher */
  const filmBtns = document.querySelectorAll('.film-switch-btn');
  const ytPlayer = document.getElementById('blog-youtube-player');
  const filmTitleEl = document.getElementById('blog-film-title');

  if (filmBtns.length && ytPlayer) {
    filmBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const vid = btn.dataset.videoId;
        const title = btn.dataset.videoTitle;
        if (!vid) return;
        filmBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        ytPlayer.src = `https://www.youtube.com/embed/${vid}?autoplay=1&mute=1&loop=1&playlist=${vid}&playsinline=1&rel=0&modestbranding=1`;
        if (filmTitleEl && title) filmTitleEl.textContent = title;
      });
    });
  }

  /* 10. Contact Page: Query Pre-fill & Form Validation */
  const inquiryForm = document.getElementById('inquiry-form');
  if (inquiryForm) {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const packageParam = params.get('package');

    const serviceSelect = document.getElementById('field-service');
    const packageSelect = document.getElementById('field-package');

    if (serviceParam && serviceSelect) {
      Array.from(serviceSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase() === serviceParam.toLowerCase()) {
          serviceSelect.value = opt.value;
        }
      });
    }

    if (packageParam && packageSelect) {
      Array.from(packageSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase() === packageParam.toLowerCase()) {
          packageSelect.value = opt.value;
        }
      });
    }

    const successPanel = document.getElementById('inquiry-success');
    const summaryText = document.getElementById('inquiry-summary-text');
    const resetBtn = document.getElementById('inquiry-reset-btn');

    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const requiredFields = [
        { id: 'field-names', msg: 'Please enter both of your names.' },
        { id: 'field-email', msg: 'Please provide a valid email address.' },
        { id: 'field-date', msg: 'Please select your target date.' },
        { id: 'field-message', msg: 'Tell us a little about your celebration.' },
      ];

      requiredFields.forEach(({ id, msg }) => {
        const input = document.getElementById(id);
        const err = document.getElementById(`${id}-error`);
        if (!input || !err) return;
        const val = input.value.trim();
        const isEmailInvalid = id === 'field-email' && (!val.includes('@') || !val.includes('.'));
        if (!val || isEmailInvalid) {
          err.textContent = msg;
          valid = false;
        } else {
          err.textContent = '';
        }
      });

      if (!valid) return;

      const coupleNames = document.getElementById('field-names').value.trim();
      const chosenService = serviceSelect ? serviceSelect.value : 'Photography';
      const chosenPkg = packageSelect && packageSelect.value ? ` (${packageSelect.value})` : '';
      const chosenDate = document.getElementById('field-date').value;

      if (summaryText) {
        summaryText.textContent = `Thank you, ${coupleNames}. We have received your ${chosenService}${chosenPkg} inquiry for ${chosenDate} and will respond within 24–48 business hours from hello@srinusunkara.com.`;
      }

      inquiryForm.style.display = 'none';
      if (successPanel) successPanel.classList.add('is-visible');
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        inquiryForm.reset();
        inquiryForm.style.display = 'block';
        if (successPanel) successPanel.classList.remove('is-visible');
      });
    }
  }
})();
