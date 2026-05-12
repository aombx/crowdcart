/**
 * Crowdcart contact form
 *
 * Credentials: js/emailjs-config.js (window.__CrowdcartEmailJS). Copy from
 * emailjs-config.example.js. Template copy/paste: emailjs/crowdcart-contact-template.txt
 *
 * When EmailJS is configured, sends via emailjs.send() to your template (To: info@crowdcart.nl).
 * Otherwise rows go to Supabase public.contact_submissions (see supabase-contact-submissions.sql).
 *
 * Anti-abuse: honeypot, minimum time on page, localStorage send caps.
 */
(function () {
  var cfg =
    typeof window.__CrowdcartEmailJS === 'object' && window.__CrowdcartEmailJS !== null
      ? window.__CrowdcartEmailJS
      : {};

  function cfgStr(a, b, fallback) {
    var v = cfg[a];
    if (v != null && String(v).trim() !== '') return String(v).trim();
    v = cfg[b];
    if (v != null && String(v).trim() !== '') return String(v).trim();
    return fallback;
  }

  var EMAILJS_PUBLIC_KEY = cfgStr('publicKey', 'public_key', 'YOUR_PUBLIC_KEY');
  var EMAILJS_SERVICE_ID = cfgStr('serviceId', 'service_id', 'YOUR_SERVICE_ID');
  var EMAILJS_TEMPLATE_ID = cfgStr('templateId', 'template_id', 'YOUR_TEMPLATE_ID');

  var REASON_GENERAL = 'general';
  var REASON_PRODUCT = 'product_request';
  var STORAGE_KEY = 'crowdcart_contact_sends';
  var MAX_SENDS_PER_HOUR = 3;
  var MAX_SENDS_PER_DAY = 8;
  var MIN_MS_BEFORE_SUBMIT = 4000;

  var pageLoadedAt = Date.now();

  var form = document.getElementById('contactForm');
  var feedback = document.getElementById('formFeedback');
  var submitBtn = document.getElementById('contactSubmit');
  var reasonSelect = document.getElementById('contact_reason');
  var messageEl = document.getElementById('message');
  var fromNameEl = document.getElementById('from_name');
  var fromEmailEl = document.getElementById('from_email');
  var reasonLabelInput = document.getElementById('contact_reason_label');
  var subjectLineInput = document.getElementById('contact_subject_line');
  var hpEl = document.getElementById('contact_hp');

  if (!form) return;

  function isEmailJsConfigured() {
    return (
      EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY' &&
      EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
      EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID'
    );
  }

  function canSendViaSupabase() {
    return typeof insertContactSubmission === 'function';
  }

  function ct(key) {
    return typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.t
      ? window.CrowdcartI18n.t(key)
      : key;
  }

  function getSendTimestamps() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr)
        ? arr.filter(function (n) {
            return typeof n === 'number' && n > 0;
          })
        : [];
    } catch (e) {
      return [];
    }
  }

  function saveSendTimestamps(arr) {
    try {
      var trimmed = arr.slice(-50);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch (e) {
      /* ignore quota */
    }
  }

  function recordSuccessfulSend() {
    var arr = getSendTimestamps();
    arr.push(Date.now());
    saveSendTimestamps(arr);
  }

  /** @returns {'hour'|'day'|null} */
  function rateLimitBlockReason() {
    var now = Date.now();
    var dayMs = 24 * 60 * 60 * 1000;
    var hourMs = 60 * 60 * 1000;
    var recent = getSendTimestamps().filter(function (t) {
      return now - t < dayMs;
    });
    var hourAgo = now - hourMs;
    var inHour = recent.filter(function (t) {
      return t > hourAgo;
    }).length;
    if (inHour >= MAX_SENDS_PER_HOUR) return 'hour';
    if (recent.length >= MAX_SENDS_PER_DAY) return 'day';
    return null;
  }

  function updateMessagePlaceholder() {
    if (!messageEl || !reasonSelect) return;
    var key =
      reasonSelect.value === REASON_PRODUCT ? 'contact.ph_message_product' : 'contact.ph_message';
    messageEl.setAttribute('placeholder', ct(key));
  }

  function syncHiddenTemplateFields() {
    if (!reasonLabelInput || !subjectLineInput || !reasonSelect) return;
    var reason = reasonSelect.value;
    var labelKey = reason === REASON_PRODUCT ? 'contact.reason_product' : 'contact.reason_general';
    reasonLabelInput.value = ct(labelKey);
    var name = fromNameEl && fromNameEl.value.trim() ? fromNameEl.value.trim() : 'Visitor';
    var subjectPrefix =
      reason === REASON_PRODUCT ? '[Crowdcart · Product request] ' : '[Crowdcart · General] ';
    subjectLineInput.value = subjectPrefix + name;
  }

  function applyReasonFromQuery() {
    if (!reasonSelect) return;
    try {
      var params = new URLSearchParams(window.location.search);
      var r = params.get('reason');
      if (r === REASON_PRODUCT) {
        reasonSelect.value = REASON_PRODUCT;
      } else if (r === REASON_GENERAL) {
        reasonSelect.value = REASON_GENERAL;
      }
    } catch (e) {
      /* ignore */
    }
    updateMessagePlaceholder();
    syncHiddenTemplateFields();
  }

  function initContactFormUI() {
    applyReasonFromQuery();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactFormUI);
  } else {
    if (typeof queueMicrotask === 'function') {
      queueMicrotask(initContactFormUI);
    } else {
      setTimeout(initContactFormUI, 0);
    }
  }

  window.addEventListener('crowdcart:i18n-applied', function () {
    applyReasonFromQuery();
  });

  window.addEventListener('crowdcart:locale', function () {
    if (submitBtn && !submitBtn.disabled) submitBtn.textContent = ct('contact.send');
    updateMessagePlaceholder();
    syncHiddenTemplateFields();
  });

  if (typeof emailjs !== 'undefined' && isEmailJsConfigured()) {
    try {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    } catch (e0) {
      try {
        emailjs.init(EMAILJS_PUBLIC_KEY);
      } catch (e1) {
        console.warn('EmailJS init failed:', e1);
      }
    }
  }

  if (reasonSelect) {
    reasonSelect.addEventListener('change', function () {
      updateMessagePlaceholder();
      syncHiddenTemplateFields();
    });
  }
  if (fromNameEl) {
    fromNameEl.addEventListener('input', syncHiddenTemplateFields);
  }

  function sendViaEmailJs() {
    var templateParams = {
      subject_line: subjectLineInput.value,
      reason: reasonSelect.value,
      reason_label: reasonLabelInput.value,
      from_name: fromNameEl.value.trim(),
      from_email: fromEmailEl.value.trim(),
      message: messageEl.value.trim()
    };
    return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
  }

  function formatSendError(err) {
    if (!err) return '';
    if (typeof err.text === 'string' && err.text) return err.text;
    if (typeof err.message === 'string' && err.message) return err.message;
    return String(err);
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    feedback.textContent = '';
    feedback.className = 'form-feedback';

    if (!isEmailJsConfigured() && !canSendViaSupabase()) {
      feedback.textContent = ct('contact.not_configured');
      feedback.classList.add('error');
      return;
    }

    if (hpEl && hpEl.value && String(hpEl.value).trim() !== '') {
      feedback.textContent = ct('contact.send_fail');
      feedback.classList.add('error');
      return;
    }

    if (Date.now() - pageLoadedAt < MIN_MS_BEFORE_SUBMIT) {
      feedback.textContent = ct('contact.too_fast');
      feedback.classList.add('error');
      return;
    }

    var rl = rateLimitBlockReason();
    if (rl) {
      feedback.textContent = ct('contact.rate_limited');
      feedback.classList.add('error');
      return;
    }

    syncHiddenTemplateFields();

    submitBtn.disabled = true;
    submitBtn.textContent = ct('contact.sending');

    try {
      if (isEmailJsConfigured() && typeof emailjs !== 'undefined') {
        await sendViaEmailJs();
      } else {
        await insertContactSubmission({
          from_name: fromNameEl.value.trim(),
          from_email: fromEmailEl.value.trim(),
          reason: reasonSelect.value,
          reason_label: reasonLabelInput.value,
          subject_line: subjectLineInput.value,
          message: messageEl.value.trim()
        });
      }
      recordSuccessfulSend();
      feedback.textContent = ct('contact.sent_ok');
      feedback.classList.add('success');
      form.reset();
      applyReasonFromQuery();
    } catch (err) {
      feedback.textContent = ct('contact.send_fail');
      feedback.classList.add('error');
      console.error('Contact send error:', err, formatSendError(err));
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = ct('contact.send');
    }
  });
})();
