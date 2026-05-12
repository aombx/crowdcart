(function () {
  var AUTOPLAY_MS = 6000;
  var SWIPE_THRESHOLD_PX = 56;
  var resizeTimer = null;

  function pt(key, vars) {
    if (typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.t) {
      return window.CrowdcartI18n.t(key, vars);
    }
    return key;
  }

  function escapeHtml(s) {
    if (s == null) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(s) {
    return escapeHtml(s).replace(/'/g, '&#39;');
  }

  function sanitizeButtonUrl(raw) {
    if (!raw || typeof raw !== 'string') return '#';
    var s = raw.trim();
    if (/^javascript:/i.test(s) || /^data:/i.test(s) || /^vbscript:/i.test(s)) return '#';
    if (/^https?:\/\//i.test(s)) {
      try {
        var u = new URL(s);
        if (u.protocol === 'http:' || u.protocol === 'https:') return s;
      } catch (e) {
        return '#';
      }
      return '#';
    }
    if (s.indexOf(':') !== -1) return '#';
    if (/^\/\//.test(s)) return '#';
    if (/^#[a-zA-Z0-9_-]+$/.test(s)) return s;
    if (s[0] === '/') return s;
    if (/^[a-zA-Z0-9][a-zA-Z0-9._/-]*\.html(\?[\w.&=%+/-]*)?(#.*)?$/i.test(s)) return s;
    return '#';
  }

  function sanitizeImageUrl(raw) {
    if (!raw || typeof raw !== 'string') return '';
    var s = raw.trim();
    if (/^javascript:/i.test(s) || /^data:/i.test(s)) return '';
    if (/^https?:\/\//i.test(s)) return s;
    if (s[0] === '/' && s[1] !== '/') return s;
    return '';
  }

  function prefersReducedMotion() {
    if (typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function buildPromoSlideHtml(row, uid, slideIndex) {
    var href = sanitizeButtonUrl(row.button_url);
    var imgUrl = sanitizeImageUrl(row.image_url);
    var title = escapeHtml(row.title || '');
    var btnLabel = escapeHtml(row.button_label || 'Learn more');
    var headingId = 'heroPromoHeading-' + uid + '-' + slideIndex;
    var relAttr = /^https?:\/\//i.test(href) ? ' rel="noopener noreferrer"' : '';
    var subHtml = row.subtitle
      ? '<p class="hero-promo-subtitle">' + escapeHtml(row.subtitle) + '</p>'
      : '';
    var promoMod = imgUrl ? ' hero-slide--promo-has-image' : ' hero-slide--promo-text-only';
    var visualHtml = imgUrl
      ? '<div class="hero-slide-promo-visual" aria-hidden="true">' +
        '<img class="hero-promo-bg-img" src="' +
        escapeAttr(imgUrl) +
        '" alt="" loading="lazy" decoding="async">' +
        '</div>'
      : '';
    return (
      '<article class="hero-slide hero-slide--promo' +
      promoMod +
      '" role="group" aria-roledescription="slide" aria-labelledby="' +
      headingId +
      '">' +
      '<div class="hero-slide-promo-inner">' +
      visualHtml +
      '<div class="hero-slide-promo-copy">' +
      '<div class="hero-slide-promo-text-block">' +
      '<h2 id="' +
      headingId +
      '" class="hero-promo-title">' +
      title +
      '</h2>' +
      subHtml +
      '</div>' +
      '<a href="' +
      escapeAttr(href) +
      '"' +
      relAttr +
      ' class="btn btn-primary btn-lg hero-promo-cta">' +
      btnLabel +
      '</a>' +
      '</div></div></article>'
    );
  }

  function initCrowdcartHeroCarousel() {
    var root = document.getElementById('heroCarousel');
    var track = document.getElementById('heroCarouselTrack');
    var viewport = document.getElementById('heroCarouselViewport');
    var controls = document.getElementById('heroCarouselControls');
    var prevBtn = document.getElementById('heroCarouselPrev');
    var nextBtn = document.getElementById('heroCarouselNext');
    var dotsEl = document.getElementById('heroCarouselDots');
    var heroEl = document.getElementById('hero');
    if (!root || !track || !viewport || !controls || !prevBtn || !nextBtn || !dotsEl) return;
    if (root.dataset.crowdcartHeroInit === '1') return;
    root.dataset.crowdcartHeroInit = '1';

    var uid = String(Date.now());
    var slides = [];
    var dots = [];
    var currentIndex = 0;
    var autoplayTimer = null;
    var pauseDepth = 0;
    var touchStartX = 0;
    var reducedMotion = prefersReducedMotion();

    if (reducedMotion) {
      root.classList.add('hero-carousel--reduced-motion');
    }

    function applyStaticHeroWallpaper(settings) {
      var staticSlide = document.getElementById('heroSlideStatic');
      var visual = document.getElementById('heroSlideStaticVisual');
      var imgEl = document.getElementById('heroSlideStaticImg');
      if (!staticSlide || !visual || !imgEl) return;
      var raw = settings && settings.background_image_url;
      var url = sanitizeImageUrl(typeof raw === 'string' ? raw : '');
      if (url) {
        imgEl.setAttribute('src', url);
        visual.hidden = false;
        staticSlide.classList.add('hero-slide--static-has-image');
      } else {
        imgEl.removeAttribute('src');
        visual.hidden = true;
        staticSlide.classList.remove('hero-slide--static-has-image');
      }
    }

    function layoutSlides() {
      var w = viewport.getBoundingClientRect().width;
      if (!w || !slides.length) return;
      for (var i = 0; i < slides.length; i++) {
        slides[i].style.flex = '0 0 ' + w + 'px';
        slides[i].style.width = w + 'px';
      }
      track.style.width = w * slides.length + 'px';
    }

    function clearAutoplay() {
      if (autoplayTimer != null) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function startAutoplay() {
      clearAutoplay();
      if (reducedMotion || pauseDepth > 0 || slides.length < 2) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      autoplayTimer = window.setInterval(function () {
        goTo(currentIndex + 1, { userInitiated: false });
      }, AUTOPLAY_MS);
    }

    function restartAutoplay() {
      clearAutoplay();
      startAutoplay();
    }

    function pauseCarousel() {
      pauseDepth++;
      clearAutoplay();
    }

    function resumeCarousel() {
      pauseDepth = Math.max(0, pauseDepth - 1);
      if (pauseDepth === 0) startAutoplay();
    }

    function syncDots() {
      for (var d = 0; d < dots.length; d++) {
        var isSel = d === currentIndex;
        dots[d].setAttribute('aria-selected', isSel ? 'true' : 'false');
        dots[d].tabIndex = isSel ? 0 : -1;
        dots[d].setAttribute('aria-label', pt('hero.carousel_dot', { n: String(d + 1) }));
      }
    }

    function syncSlidesA11y() {
      for (var s = 0; s < slides.length; s++) {
        slides[s].setAttribute('aria-hidden', s === currentIndex ? 'false' : 'true');
      }
    }

    function setTrackPosition(instant) {
      layoutSlides();
      var w = viewport.getBoundingClientRect().width;
      var offset = -currentIndex * w;
      if (instant || reducedMotion) {
        track.style.transition = 'none';
      } else {
        track.style.transition = '';
      }
      track.style.transform = 'translate3d(' + offset + 'px,0,0)';
      if (instant) {
        window.requestAnimationFrame(function () {
          track.style.transition = '';
        });
      }
    }

    function goTo(index, opts) {
      opts = opts || {};
      if (slides.length === 0) return;
      currentIndex = ((index % slides.length) + slides.length) % slides.length;
      setTrackPosition(!!opts.instant);
      syncSlidesA11y();
      syncDots();
      if (opts.userInitiated) restartAutoplay();
    }

    function onLocale() {
      syncDots();
      if (typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.applyDocument) {
        window.CrowdcartI18n.applyDocument();
      }
    }

    function onResize() {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resizeTimer = null;
        setTrackPosition(true);
      }, 120);
    }

    window.addEventListener('resize', onResize, { passive: true });

    var slidesPromise =
      typeof fetchHeroCarouselSlides === 'function'
        ? fetchHeroCarouselSlides().catch(function (err) {
            console.warn('Hero carousel slides:', err);
            return [];
          })
        : Promise.resolve([]);

    var staticPromise =
      typeof fetchHeroStaticSettings === 'function'
        ? fetchHeroStaticSettings().catch(function (err) {
            console.warn('Hero static settings:', err);
            return null;
          })
        : Promise.resolve(null);

    Promise.all([slidesPromise, staticPromise])
      .then(function (pair) {
        var rows = pair[0] || [];
        var staticSettings = pair[1];
        applyStaticHeroWallpaper(staticSettings);

        for (var i = 0; i < rows.length; i++) {
          var wrap = document.createElement('div');
          wrap.innerHTML = buildPromoSlideHtml(rows[i], uid, i).trim();
          var article = wrap.firstElementChild;
          if (article) track.appendChild(article);
        }

        slides = Array.prototype.slice.call(track.querySelectorAll('.hero-slide'));
        if (!root.dataset.heroLocaleBound) {
          root.dataset.heroLocaleBound = '1';
          window.addEventListener('crowdcart:locale', onLocale);
        }
        if (slides.length < 2) {
          root.classList.remove('hero-carousel--has-dots');
          controls.hidden = true;
          prevBtn.hidden = true;
          nextBtn.hidden = true;
          layoutSlides();
          setTrackPosition(true);
          syncSlidesA11y();
          return;
        }

        root.classList.add('hero-carousel--has-dots');
        controls.hidden = false;
        prevBtn.hidden = false;
        nextBtn.hidden = false;
        dotsEl.innerHTML = '';
        dots = [];
        for (var d = 0; d < slides.length; d++) {
          (function (slideIdx) {
            var dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'hero-carousel-dot';
            dot.setAttribute('role', 'tab');
            dot.addEventListener('click', function () {
              goTo(slideIdx, { userInitiated: true });
            });
            dotsEl.appendChild(dot);
            dots.push(dot);
          })(d);
        }

        prevBtn.addEventListener('click', function () {
          goTo(currentIndex - 1, { userInitiated: true });
        });
        nextBtn.addEventListener('click', function () {
          goTo(currentIndex + 1, { userInitiated: true });
        });

        if (heroEl) {
          heroEl.addEventListener('mouseenter', pauseCarousel);
          heroEl.addEventListener('mouseleave', resumeCarousel);
        }

        function navContains(node) {
          if (!node) return false;
          return controls.contains(node) || node === prevBtn || node === nextBtn;
        }

        function onNavFocusOut(ev) {
          if (!navContains(ev.relatedTarget)) resumeCarousel();
        }

        controls.addEventListener('focusin', pauseCarousel);
        controls.addEventListener('focusout', onNavFocusOut);
        prevBtn.addEventListener('focusin', pauseCarousel);
        prevBtn.addEventListener('focusout', onNavFocusOut);
        nextBtn.addEventListener('focusin', pauseCarousel);
        nextBtn.addEventListener('focusout', onNavFocusOut);

        document.addEventListener('visibilitychange', function () {
          if (document.hidden) clearAutoplay();
          else startAutoplay();
        });

        if (typeof window.matchMedia === 'function') {
          var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
          var onMotionChange = function () {
            reducedMotion = prefersReducedMotion();
            if (reducedMotion) {
              root.classList.add('hero-carousel--reduced-motion');
              clearAutoplay();
            } else {
              root.classList.remove('hero-carousel--reduced-motion');
              startAutoplay();
            }
            setTrackPosition(true);
          };
          if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onMotionChange);
          else if (typeof mq.addListener === 'function') mq.addListener(onMotionChange);
        }

        var touchActive = false;
        viewport.addEventListener(
          'touchstart',
          function (ev) {
            if (!ev.touches || !ev.touches[0]) return;
            touchActive = true;
            touchStartX = ev.touches[0].clientX;
          },
          { passive: true }
        );
        viewport.addEventListener(
          'touchend',
          function (ev) {
            if (!touchActive || !ev.changedTouches || !ev.changedTouches[0]) return;
            touchActive = false;
            var dx = ev.changedTouches[0].clientX - touchStartX;
            if (dx > SWIPE_THRESHOLD_PX) goTo(currentIndex - 1, { userInitiated: true });
            else if (dx < -SWIPE_THRESHOLD_PX) goTo(currentIndex + 1, { userInitiated: true });
          },
          { passive: true }
        );

        goTo(0, { instant: true });
        syncDots();
        startAutoplay();
      })
      .catch(function (err) {
        console.warn('Hero carousel:', err);
        root.classList.remove('hero-carousel--has-dots');
        controls.hidden = true;
        prevBtn.hidden = true;
        nextBtn.hidden = true;
        slides = Array.prototype.slice.call(track.querySelectorAll('.hero-slide'));
        if (!root.dataset.heroLocaleBound) {
          root.dataset.heroLocaleBound = '1';
          window.addEventListener('crowdcart:locale', onLocale);
        }
        if (slides.length) {
          layoutSlides();
          setTrackPosition(true);
          syncSlidesA11y();
        }
      });
  }

  window.initCrowdcartHeroCarousel = initCrowdcartHeroCarousel;
})();
