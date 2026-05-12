(function () {
  function eh(str) {
    if (typeof escapeHtml === 'function') return escapeHtml(str);
    if (str == null || str === '') return '';
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(String(str)));
    return div.innerHTML;
  }

  function tt(key, vars) {
    if (typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.t) {
      return window.CrowdcartI18n.t(key, vars);
    }
    return key;
  }

  function crowdcartAccountInitials(profile, email) {
    var a = '';
    var b = '';
    if (profile && profile.first_name) a = String(profile.first_name).charAt(0);
    if (profile && profile.last_name) b = String(profile.last_name).charAt(0);
    if (a && b) return (a + b).toUpperCase();
    if (email && email.length >= 2) return email.substring(0, 2).toUpperCase();
    if (email && email.length === 1) return email.toUpperCase();
    return '?';
  }

  function crowdcartCloseAccountDropdown() {
    var d = document.getElementById('crowdcartAccountDropdown');
    var t = document.getElementById('crowdcartAccountTrigger');
    if (d) {
      d.hidden = true;
      d.classList.remove('is-open');
    }
    if (t) t.setAttribute('aria-expanded', 'false');
  }

  function crowdcartToggleAccountDropdown() {
    var d = document.getElementById('crowdcartAccountDropdown');
    var t = document.getElementById('crowdcartAccountTrigger');
    if (!d || !t) return;
    var open = d.hidden;
    d.hidden = !open;
    d.classList.toggle('is-open', open);
    t.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function crowdcartFillAccountForm(profile) {
    if (!profile) return;
    var fn = document.getElementById('crowdcartFirstName');
    var ln = document.getElementById('crowdcartLastName');
    var pu = document.getElementById('crowdcartPickup');
    var na = document.getElementById('crowdcartNationality');
    if (fn) fn.value = profile.first_name || '';
    if (ln) ln.value = profile.last_name || '';
    if (pu) pu.value = profile.pickup_location || 'Eindhoven';
    if (na) {
      var natVal = profile.nationality;
      var okOther = natVal === 'Other';
      var okSource =
        typeof window.CrowdcartI18n !== 'undefined' &&
        typeof window.CrowdcartI18n.isGroupBuySourceNationality === 'function' &&
        window.CrowdcartI18n.isGroupBuySourceNationality(natVal);
      na.value = okOther || okSource ? natVal : 'Hungarian';
    }
  }

  function crowdcartBindAccountNav(session, profile) {
    var navAuth = document.getElementById('navAuth');
    if (!navAuth) return;

    var initials = crowdcartAccountInitials(profile, session.user.email);

    navAuth.innerHTML =
      '<a href="my-crowdcart.html" class="btn btn-outline btn-sm nav-my-crowdcart nav-my-crowdcart--bar" data-i18n="nav.my_crowdcart">' +
      eh(tt('nav.my_crowdcart')) +
      '</a>' +
      '<div class="nav-account" id="crowdcartNavAccount">' +
        '<button type="button" class="nav-account-trigger" id="crowdcartAccountTrigger" ' +
          'aria-expanded="false" aria-haspopup="true" aria-label="' + eh(tt('nav.account_aria')) + '">' +
          '<span class="nav-account-avatar">' + initials + '</span>' +
        '</button>' +
        '<div class="nav-account-dropdown" id="crowdcartAccountDropdown" hidden>' +
          '<p class="nav-account-email" id="crowdcartAccountEmail"></p>' +
          '<p class="nav-account-heading">' + eh(tt('account.details')) + '</p>' +
          '<form id="crowdcartProfileForm" class="nav-account-form">' +
            '<div class="nav-account-field">' +
              '<label for="crowdcartFirstName">' + eh(tt('account.first')) + '</label>' +
              '<input type="text" id="crowdcartFirstName" name="firstName" required autocomplete="given-name">' +
            '</div>' +
            '<div class="nav-account-field">' +
              '<label for="crowdcartLastName">' + eh(tt('account.last')) + '</label>' +
              '<input type="text" id="crowdcartLastName" name="lastName" required autocomplete="family-name">' +
            '</div>' +
            '<div class="nav-account-field">' +
              '<label for="crowdcartPickup">' + eh(tt('account.pickup')) + '</label>' +
              '<select id="crowdcartPickup" name="pickupLocation" required>' +
                '<option value="Eindhoven">Eindhoven</option>' +
              '</select>' +
            '</div>' +
            '<div class="nav-account-field">' +
              '<label for="crowdcartNationality">' + eh(tt('account.nationality')) + '</label>' +
              '<select id="crowdcartNationality" name="nationality" required class="nav-account-nationality" size="4" ' +
                'title="' + eh(tt('account.nationality')) + '">' +
                '<option value="Hungarian" data-i18n="nat.hungarian">' + eh(tt('nat.hungarian')) + '</option>' +
                '<option value="Romanian" data-i18n="nat.romanian">' + eh(tt('nat.romanian')) + '</option>' +
                '<option value="Other" data-i18n="nat.other">' + eh(tt('nat.other')) + '</option>' +
                '<option value="Bulgarian" data-i18n="nat.bulgarian">' + eh(tt('nat.bulgarian')) + '</option>' +
              '</select>' +
            '</div>' +
            '<button type="submit" class="btn btn-primary btn-sm nav-account-save" id="crowdcartProfileSave">' + eh(tt('account.save')) + '</button>' +
          '</form>' +
          '<p class="nav-account-feedback" id="crowdcartProfileFeedback" role="status"></p>' +
          '<button type="button" class="btn btn-outline btn-sm nav-account-logout" id="crowdcartNavLogout">' + eh(tt('account.logout')) + '</button>' +
        '</div>' +
      '</div>';

    var mcLi = document.getElementById('navMyCrowdcartItem');
    if (mcLi) {
      mcLi.hidden = false;
      mcLi.innerHTML =
        '<a href="my-crowdcart.html" class="btn btn-outline btn-sm nav-my-crowdcart nav-my-crowdcart--drawer" data-i18n="nav.my_crowdcart">' +
        eh(tt('nav.my_crowdcart')) +
        '</a>';
    }

    if (typeof window.CrowdcartI18n !== 'undefined' && typeof window.CrowdcartI18n.applyDocument === 'function') {
      window.CrowdcartI18n.applyDocument();
    }

    var emailEl = document.getElementById('crowdcartAccountEmail');
    if (emailEl) emailEl.textContent = session.user.email;

    if (profile) crowdcartFillAccountForm(profile);

    var trigger = document.getElementById('crowdcartAccountTrigger');
    var wrap = document.getElementById('crowdcartNavAccount');
    var form = document.getElementById('crowdcartProfileForm');
    var feedback = document.getElementById('crowdcartProfileFeedback');
    var logoutBtn = document.getElementById('crowdcartNavLogout');

    if (trigger) {
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        crowdcartToggleAccountDropdown();
      });
    }

    if (wrap) {
      wrap.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    }

    if (form && typeof updateProfile === 'function') {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (feedback) {
          feedback.textContent = '';
          feedback.className = 'nav-account-feedback';
        }
        var saveBtn = document.getElementById('crowdcartProfileSave');
        if (saveBtn) {
          saveBtn.disabled = true;
          saveBtn.textContent = tt('account.saving');
        }
        updateProfile({
          firstName: document.getElementById('crowdcartFirstName').value.trim(),
          lastName: document.getElementById('crowdcartLastName').value.trim(),
          pickupLocation: document.getElementById('crowdcartPickup').value,
          nationality: document.getElementById('crowdcartNationality').value
        }).then(function (updated) {
          if (feedback) {
            feedback.textContent = tt('account.saved');
            feedback.className = 'nav-account-feedback is-success';
          }
          if (updated) crowdcartFillAccountForm(updated);
          var av = document.querySelector('.nav-account-avatar');
          if (av) av.textContent = crowdcartAccountInitials(updated, session.user.email);
        }).catch(function (err) {
          if (feedback) {
            feedback.textContent = err.message || tt('account.save_err');
            feedback.className = 'nav-account-feedback is-error';
          }
        }).then(function () {
          if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = tt('account.save');
          }
        });
      });
    }

    if (logoutBtn && typeof signOut === 'function') {
      logoutBtn.addEventListener('click', function () {
        signOut().then(function () {
          window.location.reload();
        });
      });
    }
  }

  window.refreshCrowdcartAccountNav = function () {
    var navAuth = document.getElementById('navAuth');
    if (!navAuth || typeof getSession !== 'function') return;
    getSession().then(function (session) {
      if (!session) return;
      return getProfile().then(function (profile) {
        crowdcartBindAccountNav(session, profile);
      }).catch(function () {
        crowdcartBindAccountNav(session, null);
      });
    });
  };

  window.initCrowdcartAccountNav = window.refreshCrowdcartAccountNav;

  if (!window.__crowdcartAccountDocListeners) {
    window.__crowdcartAccountDocListeners = true;
    document.addEventListener('click', function () {
      crowdcartCloseAccountDropdown();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') crowdcartCloseAccountDropdown();
    });
  }
})();
