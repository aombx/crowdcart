(function () {
  var SITE_URL = 'https://crowdcart.nl';
  var OG_IMAGE = SITE_URL + '/og-image.jpg';
  var LOGO_URL = SITE_URL + '/logo.png';

  function upsertMeta(attr, key, content) {
    if (!content) return;
    var selector =
      attr === 'property'
        ? 'meta[property="' + key + '"]'
        : 'meta[name="' + key + '"]';
    var el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      if (attr === 'property') el.setAttribute('property', key);
      else el.setAttribute('name', key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  }

  function upsertCanonical(url) {
    if (!url) return;
    var el = document.querySelector('link[rel="canonical"]');
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      document.head.appendChild(el);
    }
    el.setAttribute('href', url);
  }

  function applyPageMeta(opts) {
    if (!opts || typeof opts !== 'object') return;
    var title = opts.title;
    var description = opts.description;
    var url = opts.url;
    var image = opts.image || OG_IMAGE;
    var imageAlt = opts.imageAlt;

    if (title) {
      document.title = title;
      upsertMeta('property', 'og:title', title);
      upsertMeta('name', 'twitter:title', title);
    }
    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }
    if (url) {
      upsertMeta('property', 'og:url', url);
      upsertCanonical(url);
    }
    if (image) {
      upsertMeta('property', 'og:image', image);
      upsertMeta('name', 'twitter:image', image);
    }
    if (imageAlt) {
      upsertMeta('property', 'og:image:alt', imageAlt);
    }
  }

  window.CrowdcartSeo = {
    siteUrl: SITE_URL,
    ogImage: OG_IMAGE,
    logoUrl: LOGO_URL,
    applyPageMeta: applyPageMeta
  };
})();
