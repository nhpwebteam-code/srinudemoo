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

  /* Shared Editorial Story Overlay Lightbox (works on Home Strip & Portfolio) */
  const lightboxModal = document.getElementById('editorial-lightbox');
  const lightboxTriggers = Array.from(document.querySelectorAll('[data-lightbox]'));

  if (lightboxModal && lightboxTriggers.length) {
    const modalCard = lightboxModal.querySelector('.modal-card');
    const lbImg = lightboxModal.querySelector('#lb-img');
    const lbEyebrow = lightboxModal.querySelector('#lb-eyebrow');
    const lbTitle = lightboxModal.querySelector('#lb-title');
    const lbDesc = lightboxModal.querySelector('#lb-desc');
    const lbStory2 = lightboxModal.querySelector('#lb-story-2');
    const lbClose = lightboxModal.querySelector('.modal-close');
    const scrollCue = lightboxModal.querySelector('#story-scroll-cue');
    const masonryGrid = lightboxModal.querySelector('#story-masonry-grid');
    const discoverImg = lightboxModal.querySelector('#story-discover-img');

    const studioGalleryPool = [
      { src: 'assets/images/gallery-1.jpg', alt: 'Couple beneath classical limestone columns' },
      { src: 'assets/images/gallery-2.jpg', alt: 'Bride walking through sunlit coastal meadow' },
      { src: 'assets/images/strip-1.jpg', alt: 'Intertwined hands beside bridal bouquet' },
      { src: 'assets/images/hero-portrait.jpg', alt: 'Bridal portrait in cathedral lace veil' },
      { src: 'assets/images/love-notes-bg.jpg', alt: 'Couple striding hand in hand past stone wall' },
      { src: 'assets/images/strip-2.jpg', alt: 'Luminous wedding portrait in golden afternoon light' },
      { src: 'assets/images/strip-3.jpg', alt: 'Couple embracing beside sunlit loft curtains' },
      { src: 'assets/images/gallery-3.jpg', alt: 'Editorial study of draped silk and garden roses' },
      { src: 'assets/images/strip-4.jpg', alt: 'Couple laughing together on garden linen' },
      { src: 'assets/images/about-portrait.jpg', alt: 'Editorial bridal portrait on coastal cliffs' },
      { src: 'assets/images/hero-wide.jpg', alt: 'Coastal elopement couple beside ocean bluff' },
    ];

    const columnRatios = [
      ['tall', 'portrait', 'landscape'],
      ['tall', 'square', 'tall'],
      ['landscape', 'portrait', 'portrait'],
    ];

    const buildMasonryGallery = (el) => {
      if (!masonryGrid) return;
      const primary = el.dataset.img || el.querySelector('img')?.getAttribute('src') || '';
      const extra1 = el.dataset.extra1 || '';
      const extra2 = el.dataset.extra2 || '';
      const preferred = [primary, extra1, extra2].filter(Boolean);

      const ordered = [];
      const seen = new Set();
      preferred.forEach((src) => {
        if (!seen.has(src)) {
          seen.add(src);
          const match = studioGalleryPool.find((p) => p.src === src);
          ordered.push(match || { src, alt: el.dataset.title || 'Srinu Sunkara Photograph' });
        }
      });
      studioGalleryPool.forEach((item) => {
        if (!seen.has(item.src) && ordered.length < 9) {
          seen.add(item.src);
          ordered.push(item);
        }
      });

      masonryGrid.innerHTML = '';
      for (let colIdx = 0; colIdx < 3; colIdx++) {
        const col = document.createElement('div');
        col.className = 'story-masonry-col';

        for (let rowIdx = 0; rowIdx < 3; rowIdx++) {
          const item = ordered[colIdx * 3 + rowIdx];
          if (!item) continue;
          const ratio = columnRatios[colIdx][rowIdx];
          const fig = document.createElement('figure');
          fig.className = `story-masonry-frame story-masonry-frame--${ratio}`;

          const img = document.createElement('img');
          img.src = item.src;
          img.alt = item.alt;
          img.className = 'photo-bw';
          img.loading = 'lazy';
          fig.appendChild(img);

          if ((colIdx === 0 && rowIdx === 1) || (colIdx === 2 && rowIdx === 1)) {
            const mark = document.createElement('div');
            mark.className = 'story-frame-mark';
            mark.setAttribute('aria-hidden', 'true');
            mark.innerHTML = 'Srinu Sunkara<span>Photography</span>';
            fig.appendChild(mark);
          }

          col.appendChild(fig);
        }
        masonryGrid.appendChild(col);
      }

      if (discoverImg) {
        discoverImg.src = extra2 || extra1 || 'assets/images/gallery-3.jpg';
      }
    };

    const storyReflections = [
      {
        quote: '“We’ll probably look back at these for years and still find moments we had forgotten about”',
        paragraphs: [
          'Choosing Srinu Sunkara Photography for our celebration was one of those decisions we are endlessly grateful for.',
          'They captured not just the landmark moments, but all the quiet glances and in-between laughter we didn’t even notice on the day. Opening our 35mm film gallery felt like reliving the entire weekend all over again.',
          'Every photograph feels honest, luminous, and effortlessly true to us—never overly posed, and delivered right on schedule.',
        ],
        couple: 'CLAIRE & JULIAN  —  HUDSON VALLEY',
        img: 'assets/images/hero-portrait.jpg',
      },
      {
        quote: '“Every single frame feels like a museum print—warm, unhurried, and completely alive”',
        paragraphs: [
          'We wanted editorial artistry without losing the genuine warmth of our family and guests.',
          'From scouting sunset light along the cliffs to guiding us gently through portraits in just twenty minutes, Srinu made us feel completely at ease in front of the lens.',
        ],
        couple: 'ELENA & MARCUS  —  BIG SUR',
        img: 'assets/images/about-portrait.jpg',
      },
      {
        quote: '“Opening our linen heirloom album felt like stepping back into golden hour on Lake Como”',
        paragraphs: [
          'From our very first studio consultation to holding our finished archival prints, the care and restraint of the entire experience was unmatched.',
          'These are the photographs our children and grandchildren will hold onto decades from now.',
        ],
        couple: 'SOPHIE & DANIEL  —  LAKE COMO',
        img: 'assets/images/gallery-1.jpg',
      },
    ];

    const quoteHeadingEl = lightboxModal.querySelector('#story-quote-heading');
    const quoteBodyEl = lightboxModal.querySelector('#story-quote-body');
    const quoteCoupleEl = lightboxModal.querySelector('#story-quote-couple');
    const quoteImgEl = lightboxModal.querySelector('#story-quote-img');
    const quoteCounterEl = lightboxModal.querySelector('#story-quote-counter');
    const quotePrevBtn = lightboxModal.querySelector('#story-quote-prev');
    const quoteNextBtn = lightboxModal.querySelector('#story-quote-next');
    let reflectionIdx = 0;

    const renderReflection = () => {
      const ref = storyReflections[reflectionIdx];
      if (!ref) return;
      if (quoteHeadingEl) quoteHeadingEl.textContent = ref.quote;
      if (quoteBodyEl) quoteBodyEl.innerHTML = ref.paragraphs.map((p) => `<p>${p}</p>`).join('');
      if (quoteCoupleEl) quoteCoupleEl.textContent = ref.couple;
      if (quoteImgEl) {
        quoteImgEl.src = ref.img;
        quoteImgEl.alt = ref.couple;
      }
      if (quoteCounterEl) quoteCounterEl.textContent = `${reflectionIdx + 1} / ${storyReflections.length}`;
    };

    if (quotePrevBtn) {
      quotePrevBtn.addEventListener('click', () => {
        reflectionIdx = (reflectionIdx - 1 + storyReflections.length) % storyReflections.length;
        renderReflection();
      });
    }
    if (quoteNextBtn) {
      quoteNextBtn.addEventListener('click', () => {
        reflectionIdx = (reflectionIdx + 1) % storyReflections.length;
        renderReflection();
      });
    }
    renderReflection();

    /* Interactive Consultation Calendar & Time Slot Picker */
    const calMonthEl = lightboxModal.querySelector('#story-cal-month');
    const calDaysEl = lightboxModal.querySelector('#story-cal-days');
    const calPrevBtn = lightboxModal.querySelector('#story-cal-prev');
    const calNextBtn = lightboxModal.querySelector('#story-cal-next');
    const selectedDayEl = lightboxModal.querySelector('#story-selected-day');
    const slotsWrapEl = lightboxModal.querySelector('#story-time-slots');
    const confirmBarEl = lightboxModal.querySelector('#story-slot-confirm');
    const confirmTextEl = lightboxModal.querySelector('#story-slot-confirm-text');
    const confirmLinkEl = lightboxModal.querySelector('#story-slot-book-link');

    let activeServiceName = 'Weddings';
    let viewYear = 2026;
    let viewMonth = 11; // 0-indexed: 11 = December
    let selectedDate = new Date(2026, 11, 13);
    let selectedTime = '';
    const minDate = new Date(2026, 11, 4);
    const timeOptions = ['02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM'];

    const formatFullDay = (d) =>
      d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    const formatISODate = (d) => {
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${d.getFullYear()}-${m}-${day}`;
    };

    const updateSlotConfirmation = () => {
      if (!confirmBarEl || !confirmTextEl || !confirmLinkEl) return;
      if (!selectedTime) {
        confirmBarEl.classList.remove('is-visible');
        return;
      }
      const label = `${formatFullDay(selectedDate)}, ${selectedDate.getFullYear()} at ${selectedTime} EST`;
      confirmTextEl.textContent = label;
      const note = `Requesting a 30-minute studio consultation on ${label}.`;
      confirmLinkEl.href = `contact.html?service=${encodeURIComponent(activeServiceName)}&date=${encodeURIComponent(formatISODate(selectedDate))}&notes=${encodeURIComponent(note)}`;
      confirmBarEl.classList.add('is-visible');
    };

    const renderTimeSlots = () => {
      if (!slotsWrapEl) return;
      if (selectedDayEl) selectedDayEl.textContent = formatFullDay(selectedDate);
      slotsWrapEl.innerHTML = '';
      timeOptions.forEach((time) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'story-time-btn' + (selectedTime === time ? ' is-selected' : '');
        btn.textContent = time;
        btn.addEventListener('click', () => {
          selectedTime = time;
          renderTimeSlots();
          updateSlotConfirmation();
        });
        slotsWrapEl.appendChild(btn);
      });
    };

    const renderCalendar = () => {
      if (!calDaysEl || !calMonthEl) return;
      const monthDate = new Date(viewYear, viewMonth, 1);
      calMonthEl.textContent = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      calDaysEl.innerHTML = '';

      const firstWeekday = monthDate.getDay();
      const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

      for (let i = firstWeekday - 1; i >= 0; i--) {
        const pad = document.createElement('button');
        pad.type = 'button';
        pad.className = 'story-cal-day';
        pad.disabled = true;
        pad.textContent = String(prevMonthDays - i);
        calDaysEl.appendChild(pad);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const dateObj = new Date(viewYear, viewMonth, day);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'story-cal-day';

        const isPast = dateObj < minDate;
        const isSelected =
          dateObj.getFullYear() === selectedDate.getFullYear() &&
          dateObj.getMonth() === selectedDate.getMonth() &&
          dateObj.getDate() === selectedDate.getDate();

        if (isPast) btn.disabled = true;
        if (isSelected) {
          btn.classList.add('is-selected');
          btn.innerHTML =
            '<span class="story-cal-heart">' +
            '<svg viewBox="0 0 36 34" aria-hidden="true">' +
            '<path d="M18 31.2C18 31.2 3.2 21.6 3.2 11.4C3.2 6.8 6.8 3.2 11.3 3.2C14.1 3.2 16.5 4.7 18 6.9C19.5 4.7 21.9 3.2 24.7 3.2C29.2 3.2 32.8 6.8 32.8 11.4C32.8 21.6 18 31.2 18 31.2Z" fill="#fff1f2" stroke="#c82333" stroke-width="1.8" stroke-linejoin="round"/>' +
            '</svg>' +
            `<span>${day}</span>` +
            '</span>';
        } else {
          btn.textContent = String(day);
        }

        btn.addEventListener('click', () => {
          selectedDate = dateObj;
          renderCalendar();
          renderTimeSlots();
          updateSlotConfirmation();
        });
        calDaysEl.appendChild(btn);
      }
    };

    if (calPrevBtn) {
      calPrevBtn.addEventListener('click', () => {
        if (viewYear === 2026 && viewMonth === 11) return;
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        renderCalendar();
      });
    }
    if (calNextBtn) {
      calNextBtn.addEventListener('click', () => {
        viewMonth += 1;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear += 1;
        }
        renderCalendar();
      });
    }
    renderCalendar();
    renderTimeSlots();

    if (scrollCue && modalCard) {
      scrollCue.addEventListener('click', () => {
        const bodyWrap = lightboxModal.querySelector('.story-body-wrapper');
        if (bodyWrap) {
          modalCard.scrollTo({ top: bodyWrap.offsetTop, behavior: 'smooth' });
        }
      });
    }

    const showLightboxItem = (el) => {
      if (!el) return;
      lbImg.src = el.dataset.img || el.querySelector('img')?.src || '';
      lbImg.alt = el.dataset.title || 'Srinu Sunkara Fine Art Photograph';
      if (lbEyebrow) {
        lbEyebrow.textContent =
          el.dataset.categoryLabel || 'CREATED FOR COUPLES WHO WANT MORE THAN DOCUMENTATION.';
      }
      if (lbTitle) lbTitle.textContent = el.dataset.title || '';
      if (lbDesc) lbDesc.textContent = el.dataset.desc || '';
      if (lbStory2) {
        lbStory2.textContent =
          el.dataset.story2 ||
          'While our documentary approach captures the day as it naturally unfolds, these quiet editorial moments allow us to create something more cinematic, expressive, and timeless alongside it.';
      }
      activeServiceName = el.dataset.service || el.dataset.category || 'Weddings';
      buildMasonryGallery(el);
      selectedTime = '';
      updateSlotConfirmation();
      renderTimeSlots();
    };

    const openModal = (trigger) => {
      showLightboxItem(trigger);
      lightboxModal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      if (modalCard) modalCard.scrollTop = 0;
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

    if (lbClose) lbClose.addEventListener('click', closeModal);
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.classList.contains('is-open')) closeModal();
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
    const dateParam = params.get('date');
    const notesParam = params.get('notes');

    const serviceSelect = document.getElementById('field-service');
    const packageSelect = document.getElementById('field-package');
    const dateInput = document.getElementById('field-date');
    const messageInput = document.getElementById('field-message');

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

    if (dateParam && dateInput) dateInput.value = dateParam;
    if (notesParam && messageInput && !messageInput.value) messageInput.value = notesParam;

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
