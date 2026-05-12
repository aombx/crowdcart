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

  function renderBlogMarkdown(body) {
    if (!body) return '';
    if (typeof window.marked !== 'undefined') {
      try {
        return window.marked.parse(body);
      } catch (e) {
        console.warn('marked.js parse failed, falling back to plain text', e);
      }
    }
    return '<p>' + escBlog(body).replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>') + '</p>';
  }

  function renderBlogDetail(post) {
    var dateStr = formatBlogDate(post.published_at || post.created_at);
    var heroHtml = post.header_image_url
      ? '<div class="blog-hero-wrap"><img class="blog-hero-img" src="' + escBlog(post.header_image_url) + '" alt="' + escBlog(post.title) + '"></div>'
      : '';

    return (
      heroHtml +
      '<div class="container">' +
        '<a href="blog.html" class="blog-back-link">' + escBlog(bt('blog.back')) + '</a>' +
        '<article class="blog-article">' +
          '<header class="blog-article-header">' +
            '<h1 class="blog-article-title">' + escBlog(post.title) + '</h1>' +
            (post.subtitle ? '<p class="blog-article-subtitle">' + escBlog(post.subtitle) + '</p>' : '') +
            '<div class="blog-article-meta">' +
              (dateStr ? '<span class="blog-card-date">' + escBlog(dateStr) + '</span>' : '') +
              renderReadTime(post.read_time) +
            '</div>' +
          '</header>' +
          '<div class="blog-article-body">' + renderBlogMarkdown(post.body) + '</div>' +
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
