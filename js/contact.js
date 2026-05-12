(function () {
  // ── EmailJS configuration ──
  // Replace these with your actual EmailJS credentials:
  // 1. Sign up at https://www.emailjs.com
  // 2. Add an email service (connect your info@crowdcart.nl email or a relay)
  // 3. Create a template with variables: {{from_name}}, {{from_email}}, {{message}}
  // 4. Copy your Public Key, Service ID, and Template ID below
  const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
  const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
  const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('contactSubmit');

  if (!form) return;

  window.addEventListener('crowdcart:locale', function () {
    function ct(key) {
      return typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.t
        ? window.CrowdcartI18n.t(key)
        : key;
    }
    if (submitBtn && !submitBtn.disabled) submitBtn.textContent = ct('contact.send');
  });

  if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    feedback.textContent = '';
    feedback.className = 'form-feedback';

    function ct(key) {
      return typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.t
        ? window.CrowdcartI18n.t(key)
        : key;
    }

    if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
      feedback.textContent = ct('contact.not_configured');
      feedback.classList.add('error');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = ct('contact.sending');

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      feedback.textContent = ct('contact.sent_ok');
      feedback.classList.add('success');
      form.reset();
    } catch (err) {
      feedback.textContent = ct('contact.send_fail');
      feedback.classList.add('error');
      console.error('EmailJS error:', err);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = ct('contact.send');
    }
  });
})();
