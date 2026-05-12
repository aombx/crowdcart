(function () {
  var INIT_KEY = '__crowdcartBrandingInit';

  function sanitizeLogoUrl(raw) {
    if (!raw || typeof raw !== 'string') return '';
    var s = raw.trim();
    if (/^javascript:/i.test(s) || /^data:/i.test(s)) return '';
    if (/^https?:\/\//i.test(s)) return s;
    if (s[0] === '/' && s[1] !== '/') return s;
    return '';
  }

  function clearImgHandlers(img) {
    img.onload = null;
    img.onerror = null;
  }

  /** Text mark: show fallback, hide broken / unused image. */
  function finalizeTextFallback(root, img) {
    clearImgHandlers(img);
    img.removeAttribute('src');
    img.setAttribute('hidden', '');
    root.classList.remove('crowdcart-logo--has-image');
    root.classList.remove('crowdcart-logo--pending');
  }

  /** Remote logo ready to paint. */
  function finalizeRemoteLogo(root, img) {
    clearImgHandlers(img);
    img.removeAttribute('hidden');
    root.classList.add('crowdcart-logo--has-image');
    root.classList.remove('crowdcart-logo--pending');
  }

  function applyBrandingSettings(data) {
    var raw = data && data.logo_url;
    var url = sanitizeLogoUrl(typeof raw === 'string' ? raw : '');
    var roots = document.querySelectorAll('.crowdcart-logo');
    for (var i = 0; i < roots.length; i++) {
      var root = roots[i];
      var img = root.querySelector('img.crowdcart-logo-img');
      if (!img) continue;
      clearImgHandlers(img);
      if (!url) {
        finalizeTextFallback(root, img);
        continue;
      }
      root.classList.add('crowdcart-logo--pending');
      root.classList.remove('crowdcart-logo--has-image');
      img.setAttribute('hidden', '');
      var done = false;
      function finishOk() {
        if (done) return;
        done = true;
        finalizeRemoteLogo(root, img);
      }
      function finishFail() {
        if (done) return;
        done = true;
        finalizeTextFallback(root, img);
      }
      img.onload = finishOk;
      img.onerror = finishFail;
      img.setAttribute('src', url);
      if (img.complete && img.naturalWidth > 0) {
        finishOk();
      }
    }
  }

  function setAllLogosPending() {
    var roots = document.querySelectorAll('.crowdcart-logo');
    for (var j = 0; j < roots.length; j++) {
      roots[j].classList.add('crowdcart-logo--pending');
    }
  }

  function initCrowdcartBranding() {
    if (window[INIT_KEY]) return;
    window[INIT_KEY] = true;
    setAllLogosPending();
    if (typeof fetchBrandingSettings === 'function') {
      fetchBrandingSettings()
        .then(function (row) {
          applyBrandingSettings(row);
        })
        .catch(function (err) {
          console.warn('Branding settings:', err);
          applyBrandingSettings(null);
        });
    } else {
      applyBrandingSettings(null);
    }
  }

  window.initCrowdcartBranding = initCrowdcartBranding;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCrowdcartBranding);
  } else {
    initCrowdcartBranding();
  }
})();
