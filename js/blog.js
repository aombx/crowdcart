(function () {
  function bt(key, vars) {
    if (typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.t) {
      return window.CrowdcartI18n.t(key, vars);
    }
    return key;
  }

  function escBlog(str) {
    if (!str) return '';
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(String(str)));
    return div.innerHTML;
  }

  function formatBlogDate(iso) {
    if (!iso) return '';
    try {
      var locale = (typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.getLocale)
        ? window.CrowdcartI18n.getLocale()
        : 'en';
      var localeMap = { en: 'en-GB', hu: 'hu-HU', ro: 'ro-RO', bg: 'bg-BG' };
      return new Date(iso).toLocaleDateString(localeMap[locale] || 'en-GB', {
        day: 'numeric', month: 'long', year: 'numeric'
      });
    } catch (e) {
      return String(iso).slice(0, 10);
    }
  }

  function renderReadTime(mins) {
    if (!mins || isNaN(Number(mins))) return '';
    return '<span class="blog-read-time">' + escBlog(bt('blog.min_read', { n: Number(mins) })) + '</span>';
  }

  function renderBlogCard(post) {
    var imgHtml = post.header_image_url
      ? '<img class="blog-card-img" src="' + escBlog(post.header_image_url) + '" alt="' + escBlog(post.title) + '" loading="lazy">'
      : '<div class="blog-card-img blog-card-img-placeholder" aria-hidden="true"></div>';

    var dateStr = formatBlogDate(post.published_at || post.created_at);

    return (
      '<article class="blog-card">' +
        '<a href="blog-post.html?slug=' + encodeURIComponent(post.slug) + '" class="blog-card-img-link" tabindex="-1" aria-hidden="true">' +
          imgHtml +
        '</a>' +
        '<div class="blog-card-body">' +
          '<div class="blog-card-meta">' +
            (dateStr ? '<span class="blog-card-date">' + escBlog(dateStr) + '</span>' : '') +
            renderReadTime(post.read_time) +
          '</div>' +
          '<h2 class="blog-card-title">' +
            '<a href="blog-post.html?slug=' + encodeURIComponent(post.slug) + '">' + escBlog(post.title) + '</a>' +
          '</h2>' +
          (post.subtitle ? '<p class="blog-card-subtitle">' + escBlog(post.subtitle) + '</p>' : '') +
          '<a href="blog-post.html?slug=' + encodeURIComponent(post.slug) + '" class="btn btn-outline btn-sm blog-card-cta">' +
            escBlog(bt('blog.read_more')) +
          '</a>' +
        '</div>' +
      '</article>'
    );
  }

  function normalizeBlogBody(body) {
    if (!body) return '';
    return String(body).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  }

  function looksLikeBlogHtml(body) {
    return /<\s*(p|br|em|i|strong|b|ul|ol|li|h[1-6]|blockquote|a|div|span)\b[^>]*>/i.test(body);
  }

  function applyInlineBlogFormatting(html) {
    return html
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
  }

  function renderBlogRichText(body) {
    body = normalizeBlogBody(body);
    if (!body) return '';

    if (looksLikeBlogHtml(body)) {
      if (typeof window.DOMPurify !== 'undefined') {
        return window.DOMPurify.sanitize(body, {
          USE_PROFILES: { html: true },
          ADD_ATTR: ['target', 'rel']
        });
      }
      return escBlog(body);
    }

    var html = escBlog(body);
    html = html.replace(/ {2,}/g, function (match) {
      return ' ' + '\u00A0'.repeat(match.length - 1);
    });
    html = html.replace(/\n/g, '<br>');
    html = applyInlineBlogFormatting(html);

    return '<div class="blog-article-plain">' + html + '</div>';
  }

  function renderBlogDetail(post) {
    var dateStr = formatBlogDate(post.published_at || post.created_at);
    var heroHtml = post.header_image_url
      ? '<div class="blog-hero-wrap"><img class="blog-hero-img" src="' + escBlog(post.header_image_url) + '" alt="' + escBlog(post.title) + '"></div>'
      : '';

    return (
      '<div class="container">' +
        '<a href="blog.html" class="blog-back-link">' + escBlog(bt('blog.back')) + '</a>' +
        '<article class="blog-article">' +
          '<header class="blog-article-header">' +
            '<h1 class="blog-article-title">' + escBlog(post.title) + '</h1>' +
            heroHtml +
            (post.subtitle ? '<p class="blog-article-subtitle">' + escBlog(post.subtitle) + '</p>' : '') +
            '<div class="blog-article-meta">' +
              (dateStr ? '<span class="blog-card-date">' + escBlog(dateStr) + '</span>' : '') +
              renderReadTime(post.read_time) +
            '</div>' +
          '</header>' +
          '<div class="blog-article-body">' + renderBlogRichText(post.body) + '</div>' +
        '</article>' +
      '</div>'
    );
  }

  function renderBlogNotFound() {
    return (
      '<div class="container">' +
        '<a href="blog.html" class="blog-back-link">' + escBlog(bt('blog.back')) + '</a>' +
        '<div class="empty-state" style="margin-top:48px">' +
          '<h2>' + escBlog(bt('blog.not_found')) + '</h2>' +
          '<p>' + escBlog(bt('blog.not_found_text')) + '</p>' +
        '</div>' +
      '</div>'
    );
  }

  window.renderBlogCard = renderBlogCard;
  window.renderBlogDetail = renderBlogDetail;
  window.renderBlogNotFound = renderBlogNotFound;
  window.formatBlogDate = formatBlogDate;
})();
