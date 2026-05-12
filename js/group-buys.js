function _t(key, vars) {
  if (typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.t) {
    return window.CrowdcartI18n.t(key, vars);
  }
  return key;
}

function formatEur(amount) {
  return '\u20AC' + Number(amount).toFixed(2).replace('.', ',');
}

/** Parse DB / ISO-like timestamps (incl. Postgres "YYYY-MM-DD HH:mm:ss+00" with a space). */
function parseInstantMs(value) {
  if (value == null || value === '') return NaN;
  if (typeof value === 'number' && isFinite(value)) {
    return value > 1e12 ? value : value * 1000;
  }
  var s = String(value).trim();
  if (!s) return NaN;
  if (/^\d{4}-\d{2}-\d{2} \d/.test(s)) s = s.replace(' ', 'T');
  var t = new Date(s).getTime();
  return t;
}

/** Scheduled open time from row (Supabase column is opens_at; open_at supported as alias). */
function groupBuyOpensAtRaw(gb) {
  if (!gb) return null;
  var v = gb.opens_at;
  if (v == null || v === '') v = gb.open_at;
  if (v == null || v === '') return null;
  return v;
}

function getCountdownParts(deadline) {
  var ms = parseInstantMs(deadline);
  if (isNaN(ms)) return null;
  var diff = ms - Date.now();
  if (diff <= 0) return null;
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000)
  };
}

function renderCountdownText(deadline) {
  var parts = getCountdownParts(deadline);
  if (!parts) return _t('gb_card.deadline_passed');
  return _t('gb_card.countdown', { d: parts.d, h: parts.h, m: parts.m, s: parts.s });
}

function escapeHtml(str) {
  if (!str) return '';
  var div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

function groupBuyPickupLocation(gb) {
  if (gb && gb.pickup_location && String(gb.pickup_location).trim()) {
    return String(gb.pickup_location).trim();
  }
  return 'Eindhoven';
}

function groupBuyIsLocked(gb) {
  var raw = groupBuyOpensAtRaw(gb);
  if (raw == null) return false;
  var t = parseInstantMs(raw);
  if (isNaN(t)) return false;
  return t > Date.now();
}

function groupBuyBannerImage(gb) {
  if (!gb) return '';
  var candidate = gb.banner_image_url || gb.image_url || gb.photo_url || gb.header_image_url || gb.cover_image_url;
  if (candidate && String(candidate).trim()) return String(candidate).trim();
  var title = gb.title ? String(gb.title).trim() : 'Crowdcart Group Buy';
  var svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700" viewBox="0 0 1200 700">' +
      '<defs>' +
        '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#f6f3f2"/>' +
          '<stop offset="55%" stop-color="#eae7e7"/>' +
          '<stop offset="100%" stop-color="#dcd9d9"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<rect width="1200" height="700" fill="url(#bg)"/>' +
      '<rect x="68" y="92" width="1064" height="516" rx="18" fill="#fffdfc" stroke="#bec8cd" stroke-width="6"/>' +
      '<text x="600" y="370" text-anchor="middle" fill="#00657d" font-size="56" font-family="Arial, sans-serif" font-weight="700">' +
        escapeHtml(title) +
      '</text>' +
    '</svg>';
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function renderOpensCountdownText(opensAt) {
  var parts = getCountdownParts(opensAt);
  if (!parts) return _t('gb_card.open_for_orders');
  return _t('gb_card.opens_in', { d: parts.d, h: parts.h, m: parts.m, s: parts.s });
}

var PICKUP_PIN_SVG =
  '<svg class="card-label-icon card-label-icon--pickup" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

function renderGroupBuyMetaLabels(gb) {
  var pickup = groupBuyPickupLocation(gb);
  var tip = escapeHtml(_t('account.pickup') + ': ' + pickup);
  return (
    '<div class="card-meta-labels">' +
      '<span class="card-country">' + escapeHtml(gb.country) + '</span>' +
      '<span class="card-pickup" title="' + tip + '">' +
        PICKUP_PIN_SVG +
        '<span class="card-pickup-text">' + escapeHtml(pickup) + '</span>' +
      '</span>' +
    '</div>'
  );
}

function urgencyUntilShippingHtml(remaining, pickupLabel) {
  if (remaining > 0) {
    return '<p class="urgency-text">' + _t('gb_card.until_ship', { amount: formatEur(remaining), place: escapeHtml(pickupLabel) }) + '</p>';
  }
  return '<p class="urgency-text" style="color:var(--color-success)">' + escapeHtml(_t('gb_card.threshold')) + '</p>';
}

function renderContributorStack(badge) {
  var total = badge && badge.total != null ? Number(badge.total) : 0;
  if (isNaN(total) || total < 1) {
    return (
      '<div class="contributor-row contributor-row--empty">' +
        '<span class="contributor-be-first">' + escapeHtml(_t('gb_card.be_first')) + '</span>' +
      '</div>'
    );
  }
  var initials = badge && Array.isArray(badge.initials) ? badge.initials : [];
  var contributedPhrase = total === 1
    ? _t('gb_card.contrib_one', { n: '<strong>1</strong>' })
    : _t('gb_card.contrib_many', { n: '<strong>' + total + '</strong>' });
  var html = '<div class="contributor-row">' +
    '<span class="contributor-count">' + contributedPhrase + '</span>' +
    '<div class="contributor-stack">';
  for (var i = 0; i < initials.length; i++) {
    html += '<span class="contributor-avatar" title="' + escapeHtml(_t('gb_card.contrib_avatar')) + '">' + escapeHtml(initials[i]) + '</span>';
  }
  html += '</div>';
  if (total > 5) {
    html += '<span class="contributor-plus" title="' + escapeHtml(_t('gb_card.contrib_more', { n: total - 5 })) + '">+' + (total - 5) + '</span>';
  }
  html += '</div>';
  return html;
}

function renderGroupBuyCard(gb, contributorBadge) {
  var locked = groupBuyIsLocked(gb);
  var cardClass = 'group-buy-card' + (locked ? ' group-buy-card--locked group-buy-card--upcoming' : '');
  var pct = gb.threshold_amount > 0
    ? Math.min(100, Math.round((gb.current_amount / gb.threshold_amount) * 100))
    : 0;
  var remaining = Math.max(0, gb.threshold_amount - gb.current_amount);
  var almostClass = pct >= 75 ? ' almost' : '';
  var urgency = locked ? '' : urgencyUntilShippingHtml(remaining, groupBuyPickupLocation(gb));
  var contributors = locked ? '' : renderContributorStack(contributorBadge);

  var opensRaw = groupBuyOpensAtRaw(gb);
  var opensBanner = '';
  if (opensRaw != null && locked) {
    opensBanner =
      '<div class="group-buy-opens-banner group-buy-opens-banner--upcoming">' +
        '<span class="group-buy-opens-icon" aria-hidden="true">&#128274;</span>' +
        '<div class="group-buy-opens-text">' +
          '<strong class="group-buy-opens-label">' + escapeHtml(_t('gb_card.opens_soon_banner')) + '</strong>' +
          '<p class="countdown-opens" data-opens-at="' + escapeHtml(String(opensRaw)) + '">' +
            renderOpensCountdownText(opensRaw) +
          '</p>' +
        '</div>' +
      '</div>';
  }

  var deadlineRow = '';

  var bannerBadge = locked
    ? '<span class="card-banner-badge card-banner-badge--locked">' + escapeHtml(_t('gb_card.opens_soon_banner')) + '</span>'
    : '<span class="card-banner-badge" data-deadline-badge="' + gb.deadline + '">' + renderCountdownText(gb.deadline) + '</span>';

  return '<div class="' + cardClass + '" data-id="' + gb.id + '">' +
    '<div class="card-banner-wrap">' +
      '<img class="card-banner-img" src="' + escapeHtml(groupBuyBannerImage(gb)) + '" alt="' + escapeHtml(gb.title) + '" loading="lazy">' +
      bannerBadge +
    '</div>' +
    opensBanner +
    renderGroupBuyMetaLabels(gb) +
    '<h3 class="card-title">' + escapeHtml(gb.title) + '</h3>' +
    '<p class="card-desc">' + escapeHtml(gb.description || '') + '</p>' +
    '<div class="progress-bar"><div class="progress-fill' + almostClass + '" style="width:' + pct + '%"></div></div>' +
    '<div class="progress-info">' +
      '<span class="progress-amount">' + formatEur(gb.current_amount) + ' / ' + formatEur(gb.threshold_amount) + '</span>' +
      '<span>' + pct + '%</span>' +
    '</div>' +
    contributors +
    urgency +
    deadlineRow +
    '<div class="card-actions"><a href="group-buy.html?id=' + gb.id + '" class="btn btn-primary btn-join-groupbuy">' + escapeHtml(_t('gb_card.view_details')) + '</a></div>' +
    '</div>';
}

var _cardCountdownIntervalId = null;

function startCardCountdowns() {
  function tick() {
    var badgeEls = document.querySelectorAll('[data-deadline-badge]');
    for (var b = 0; b < badgeEls.length; b++) {
      badgeEls[b].textContent = renderCountdownText(badgeEls[b].getAttribute('data-deadline-badge'));
    }
    var openEls = document.querySelectorAll('[data-opens-at]');
    for (var j = 0; j < openEls.length; j++) {
      var el = openEls[j];
      var at = el.getAttribute('data-opens-at');
      el.textContent = renderOpensCountdownText(at);
      if (!groupBuyIsLocked({ opens_at: at })) {
        var banner = el.closest('.group-buy-opens-banner, .detail-opens-banner');
        if (banner) banner.remove();
        var card = el.closest('.group-buy-card');
        if (card) {
          card.classList.remove('group-buy-card--locked');
          card.classList.remove('group-buy-card--upcoming');
        }
      }
    }
  }
  tick();
  if (_cardCountdownIntervalId != null) return;
  _cardCountdownIntervalId = setInterval(tick, 1000);
}

function sortByCompletion(buys) {
  return buys.slice().sort(function (a, b) {
    var pctA = a.threshold_amount > 0 ? a.current_amount / a.threshold_amount : 0;
    var pctB = b.threshold_amount > 0 ? b.current_amount / b.threshold_amount : 0;
    return pctB - pctA;
  });
}

function sortGroupBuysForDisplay(buys) {
  return buys.slice().sort(function (a, b) {
    var aLocked = groupBuyIsLocked(a);
    var bLocked = groupBuyIsLocked(b);
    if (aLocked !== bLocked) return aLocked ? 1 : -1;
    if (aLocked && bLocked) {
      var ta = parseInstantMs(groupBuyOpensAtRaw(a));
      var tb = parseInstantMs(groupBuyOpensAtRaw(b));
      if (isNaN(ta)) ta = Infinity;
      if (isNaN(tb)) tb = Infinity;
      return ta - tb;
    }
    var pctA = a.threshold_amount > 0 ? a.current_amount / a.threshold_amount : 0;
    var pctB = b.threshold_amount > 0 ? b.current_amount / b.threshold_amount : 0;
    return pctB - pctA;
  });
}

/** Home preview: if any opens_at-locked buys exist, show at least one as the last card; active buys fill earlier slots. */
function selectHomePreviewGroupBuys(buys, limit) {
  limit = limit == null ? 3 : limit;
  if (!buys || buys.length === 0) return [];
  var locked = [];
  var unlocked = [];
  for (var i = 0; i < buys.length; i++) {
    if (groupBuyIsLocked(buys[i])) locked.push(buys[i]);
    else unlocked.push(buys[i]);
  }
  locked.sort(function (a, b) {
    var ta = parseInstantMs(groupBuyOpensAtRaw(a));
    var tb = parseInstantMs(groupBuyOpensAtRaw(b));
    if (isNaN(ta)) ta = Infinity;
    if (isNaN(tb)) tb = Infinity;
    return ta - tb;
  });
  var unlockedSorted = sortGroupBuysForDisplay(unlocked);
  if (locked.length === 0) {
    return unlockedSorted.slice(0, limit);
  }
  if (unlockedSorted.length === 0) {
    return locked.slice(0, limit);
  }
  var headCount = Math.max(0, limit - 1);
  var out = unlockedSorted.slice(0, headCount);
  out.push(locked[0]);
  return out;
}

window.renderGroupBuyMetaLabels = renderGroupBuyMetaLabels;
window.groupBuyIsLocked = groupBuyIsLocked;
window.groupBuyOpensAtRaw = groupBuyOpensAtRaw;
window.renderOpensCountdownText = renderOpensCountdownText;
window.sortGroupBuysForDisplay = sortGroupBuysForDisplay;
window.selectHomePreviewGroupBuys = selectHomePreviewGroupBuys;
