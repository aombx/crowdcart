(function () {
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    var links = navLinks.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    }
    var langSelect = document.getElementById('crowdcartLang');
    if (langSelect) {
      langSelect.addEventListener('change', function () {
        navLinks.classList.remove('open');
      });
    }
    var navAuth = document.getElementById('navAuth');
    if (navAuth) {
      navAuth.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    }
  }

  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  function crowdcartLoadPreviewGrid() {
    var previewGrid = document.getElementById('previewGrid');
    if (!previewGrid || typeof fetchGroupBuys !== 'function' || typeof fetchContributorBadges !== 'function') return;

    function pt(key) {
      if (typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.t) {
        return window.CrowdcartI18n.t(key);
      }
      return key;
    }

    previewGrid.innerHTML = '<div class="empty-state"><p>' + escapeHtml(pt('preview.loading')) + '</p></div>';
    fetchGroupBuys().then(function (buys) {
      buys = typeof selectHomePreviewGroupBuys === 'function'
        ? selectHomePreviewGroupBuys(buys, 3)
        : (typeof sortGroupBuysForDisplay === 'function' ? sortGroupBuysForDisplay(buys) : sortByCompletion(buys)).slice(0, 3);
      if (buys.length === 0) {
        previewGrid.innerHTML = '<div class="empty-state"><p>' + escapeHtml(pt('preview.empty')) + '</p></div>';
        return;
      }
      var ids = buys.map(function (b) { return b.id; });
      return fetchContributorBadges(ids).catch(function () { return {}; }).then(function (map) {
        previewGrid.innerHTML = buys.map(function (gb) {
          return renderGroupBuyCard(gb, map[gb.id]);
        }).join('');
        startCardCountdowns();
      });
    }).catch(function (err) {
      console.error('Preview fetch error:', err);
      previewGrid.innerHTML = '<div class="empty-state"><p>' + escapeHtml(pt('gb_page.err_try')) + '</p></div>';
    });
  }

  function initSignupPopup() {
    var popupKey = 'crowdcart_signup_popup_seen_v2';
    var popupDelayMs = 5000;
    var sessionCheckTimeoutMs = 1500;
    var overlay = document.getElementById('signupPopupOverlay');
    var dismissBtn = document.getElementById('signupPopupDismissBtn');
    var closeBtn = document.getElementById('signupPopupClose');
    var signupBtn = document.getElementById('signupPopupSignupBtn');
    var popupDismissed = false;
    if (!overlay) return;

    function getStoredSeen() {
      try {
        if (!window.localStorage) return null;
        return localStorage.getItem(popupKey);
      } catch (e) {
        return null;
      }
    }

    if (getStoredSeen() === '1') return;

    function markSeen() {
      try {
        if (!window.localStorage) return;
        localStorage.setItem(popupKey, '1');
      } catch (e) {
        // Ignore storage errors so dismiss can still work in-memory.
      }
    }

    function hidePopup() {
      overlay.hidden = true;
      document.body.classList.remove('has-signup-popup');
    }

    function showPopup() {
      if (popupDismissed) return;
      overlay.hidden = false;
      document.body.classList.add('has-signup-popup');
    }

    function onDismiss(e) {
      if (e && typeof e.preventDefault === 'function') e.preventDefault();
      popupDismissed = true;
      markSeen();
      hidePopup();
    }

    if (dismissBtn) dismissBtn.addEventListener('click', onDismiss);
    if (closeBtn) closeBtn.addEventListener('click', onDismiss);
    if (signupBtn) {
      signupBtn.addEventListener('click', function () {
        markSeen();
      });
    }

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) onDismiss();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !overlay.hidden) onDismiss();
    });

    window.setTimeout(function () {
      if (popupDismissed || getStoredSeen() === '1') return;

      // Fail-open for CTA visibility: if auth check is unavailable/slow, treat as logged out.
      if (typeof getSession !== 'function') {
        showPopup();
        return;
      }

      var timedSessionCheck = Promise.race([
        getSession(),
        new Promise(function (resolve) {
          window.setTimeout(function () { resolve(null); }, sessionCheckTimeoutMs);
        })
      ]);

      timedSessionCheck.then(function (session) {
        if (session) return;
        showPopup();
      }).catch(function () {
        showPopup();
      });
    }, popupDelayMs);
  }

  window.addEventListener('crowdcart:locale', function () {
    crowdcartLoadPreviewGrid();
  });

  if (typeof CrowdcartI18n !== 'undefined' && typeof CrowdcartI18n.initPage === 'function') {
    CrowdcartI18n.initPage();
  } else {
    if (typeof initCrowdcartAccountNav === 'function') initCrowdcartAccountNav();
    crowdcartLoadPreviewGrid();
  }

  if (typeof initCrowdcartHeroCarousel === 'function') {
    initCrowdcartHeroCarousel();
  }

  initSignupPopup();
})();
