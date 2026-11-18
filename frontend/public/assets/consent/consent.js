(function () {
  "use strict";

  var COOKIE_NAME = "pramiq_consent";
  var STORAGE_KEY = "pramiq_consent_fallback";
  var CONFIG_URL = "/assets/legal/legal.config.json";
  var COOKIES_URL = "/assets/consent/cookies.json";
  var LOGO_URL = "/assets/consent/pramiq-logo-light.svg";

  var state = {
    config: {
      consentVersion: 1,
      cookieLifetimeDays: 365,
      showRejectAll: true,
      consentLogEndpoint: null
    },
    cookiesList: [
      {
        name: "pramiq_consent",
        provider: "PramIQ",
        category: "necessary",
        purpose: "Stores your cookie choices and the version of the policy you consented to",
        duration: "12 months",
        party: "first"
      }
    ],
    consent: null,
    bannerEl: null,
    modalEl: null,
    lastFocusedEl: null,
    initialized: false
  };

  var CATEGORY_META = [
    {
      key: "necessary",
      shortKey: "n",
      title: "Strictly necessary",
      locked: true,
      description:
        "These cookies are required for the website to work, for example to remember your cookie choice, keep the site secure, and protect forms from abuse. They do not identify you personally."
    },
    {
      key: "analytics",
      shortKey: "a",
      title: "Performance & analytics",
      locked: false,
      description:
        "These cookies help us understand how visitors use the site, such as which pages are most visited, so we can improve content and performance. Information is aggregated."
    },
    {
      key: "functional",
      shortKey: "f",
      title: "Functional",
      locked: false,
      description:
        "These cookies remember your choices, such as language or display preferences, and enable features like embedded videos or chat."
    },
    {
      key: "marketing",
      shortKey: "m",
      title: "Targeting & marketing",
      locked: false,
      description:
        "These cookies are set by us or our partners to measure the effectiveness of our campaigns and show relevant content. They may track you across websites."
    }
  ];

  function hasGPC() {
    return Boolean(typeof navigator !== "undefined" && navigator.globalPrivacyControl === true);
  }

  function generateUuid() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      var v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function readCookie(name) {
    var prefix = name + "=";
    var parts = document.cookie ? document.cookie.split("; ") : [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].indexOf(prefix) === 0) {
        return decodeURIComponent(parts[i].slice(prefix.length));
      }
    }
    return null;
  }

  function writeCookie(name, value, maxAgeSeconds) {
    var cookieStr =
      name +
      "=" +
      encodeURIComponent(value) +
      "; Path=/; Max-Age=" +
      maxAgeSeconds +
      "; SameSite=Lax";
    if (window.location.protocol === "https:") {
      cookieStr += "; Secure";
    }
    document.cookie = cookieStr;
  }

  function deleteCookie(name) {
    var host = window.location.hostname;
    var paths = ["/"];
    var domains = ["", host, "." + host];
    for (var i = 0; i < paths.length; i++) {
      for (var j = 0; j < domains.length; j++) {
        var d = domains[j] ? "; Domain=" + domains[j] : "";
        document.cookie = name + "=; Path=" + paths[i] + d + "; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT";
      }
    }
  }

  function readStoredConsent() {
    var raw = readCookie(COOKIE_NAME);
    if (!raw) {
      try {
        raw = window.localStorage.getItem(STORAGE_KEY);
      } catch (e) {
        raw = null;
      }
    }
    if (!raw) return null;
    try {
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function isConsentValid(record) {
    if (!record) return false;
    var minVersion = Number(state.config.consentVersion) || 1;
    if (Number(record.v) < minVersion) return false;
    var maxAgeSeconds = (Number(state.config.cookieLifetimeDays) || 365) * 86400;
    var now = Math.floor(Date.now() / 1000);
    if (!record.ts || now - Number(record.ts) > maxAgeSeconds) return false;
    return true;
  }

  function toChoicesObject(record) {
    var gpc = hasGPC();
    if (!record) {
      return {
        necessary: true,
        analytics: false,
        functional: false,
        marketing: false,
        gpc: gpc,
        version: state.config.consentVersion,
        decided: false
      };
    }
    return {
      necessary: true,
      analytics: Number(record.a) === 1,
      functional: Number(record.f) === 1,
      marketing: gpc ? false : Number(record.m) === 1,
      gpc: gpc,
      version: Number(record.v),
      timestamp: Number(record.ts),
      consentId: record.id || null,
      decided: true
    };
  }

  function updateGoogleConsentMode(choices) {
    if (typeof window.gtag !== "function") return;
    window.gtag("consent", "update", {
      ad_storage: choices.marketing ? "granted" : "denied",
      ad_user_data: choices.marketing ? "granted" : "denied",
      ad_personalization: choices.marketing ? "granted" : "denied",
      analytics_storage: choices.analytics ? "granted" : "denied",
      functionality_storage: choices.functional ? "granted" : "denied",
      security_storage: "granted"
    });
  }

  function activateGatedElements(choices) {
    var scripts = document.querySelectorAll('script[type="text/plain"][data-consent]');
    for (var i = 0; i < scripts.length; i++) {
      var s = scripts[i];
      var cat = s.getAttribute("data-consent");
      if (cat && choices[cat] && !s.getAttribute("data-consent-activated")) {
        s.setAttribute("data-consent-activated", "true");
        var replacement = document.createElement("script");
        var src = s.getAttribute("data-src");
        if (src) {
          replacement.src = src;
          replacement.async = true;
        } else {
          replacement.textContent = s.textContent;
        }
        s.parentNode.insertBefore(replacement, s.nextSibling);
      }
    }

    var iframes = document.querySelectorAll("iframe[data-consent][data-src]");
    for (var j = 0; j < iframes.length; j++) {
      var frame = iframes[j];
      var fCat = frame.getAttribute("data-consent");
      if (fCat && choices[fCat] && !frame.getAttribute("src")) {
        frame.setAttribute("src", frame.getAttribute("data-src"));
        var placeholders = document.querySelectorAll('.consent-placeholder[data-for="' + fCat + '"]');
        for (var k = 0; k < placeholders.length; k++) {
          placeholders[k].style.display = "none";
        }
      }
    }
  }

  function cleanupWithdrawnCookies(prevChoices, nextChoices) {
    var revokedAnyNonEssential = false;
    ["analytics", "functional", "marketing"].forEach(function (cat) {
      if (prevChoices && prevChoices[cat] && !nextChoices[cat]) {
        revokedAnyNonEssential = true;
        state.cookiesList.forEach(function (c) {
          if (c.category === cat && c.name) {
            deleteCookie(c.name);
          }
        });
      }
    });
    return revokedAnyNonEssential;
  }

  function saveConsent(choicesInput) {
    var prevChoices = toChoicesObject(state.consent);
    var gpc = hasGPC();
    var existingId = state.consent && state.consent.id ? state.consent.id : generateUuid();
    var record = {
      v: Number(state.config.consentVersion) || 1,
      ts: Math.floor(Date.now() / 1000),
      id: existingId,
      n: 1,
      a: choicesInput.analytics ? 1 : 0,
      f: choicesInput.functional ? 1 : 0,
      m: gpc ? 0 : choicesInput.marketing ? 1 : 0
    };

    var serialized = JSON.stringify(record);
    var maxAgeSeconds = (Number(state.config.cookieLifetimeDays) || 365) * 86400;
    writeCookie(COOKIE_NAME, serialized, maxAgeSeconds);
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch (e) {
      // Ignore storage failures
    }

    state.consent = record;
    var nextChoices = toChoicesObject(record);
    var revoked = cleanupWithdrawnCookies(prevChoices, nextChoices);

    updateGoogleConsentMode(nextChoices);
    activateGatedElements(nextChoices);

    if (state.config.consentLogEndpoint) {
      try {
        fetch(state.config.consentLogEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            consentId: record.id,
            version: record.v,
            choices: {
              necessary: true,
              analytics: nextChoices.analytics,
              functional: nextChoices.functional,
              marketing: nextChoices.marketing
            },
            timestamp: record.ts,
            pageUrl: window.location.pathname
          })
        }).catch(function () {});
      } catch (e) {}
    }

    document.dispatchEvent(new CustomEvent("pramiq:consent-changed", { detail: nextChoices }));
    hideBanner();
    closeModal(false);

    if (revoked) {
      window.location.reload();
    }
  }

  function getActiveCategories() {
    var active = { necessary: true };
    state.cookiesList.forEach(function (item) {
      if (item && item.category) active[item.category] = true;
    });
    var gated = document.querySelectorAll("[data-consent]");
    for (var i = 0; i < gated.length; i++) {
      var cat = gated[i].getAttribute("data-consent");
      if (cat) active[cat] = true;
    }
    return CATEGORY_META.filter(function (meta) {
      return Boolean(active[meta.key]);
    });
  }

  function showBanner() {
    if (state.bannerEl || !document.body) return;
    var banner = document.createElement("section");
    banner.className = "pramiq-consent-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Cookie consent");

    var rejectBtnHtml =
      state.config.showRejectAll !== false
        ? '<button type="button" class="pramiq-consent-btn-secondary" data-consent-action="reject">Reject non-essential</button>'
        : "";

    banner.innerHTML =
      '<div class="pramiq-consent-banner-inner">' +
      '  <div class="pramiq-consent-logo-row">' +
      '    <img src="' + LOGO_URL + '" alt="PramIQ" width="120" height="40" class="pramiq-consent-logo" />' +
      "  </div>" +
      '  <h2 class="pramiq-consent-heading" tabindex="-1">We use cookies to make our website work and to improve your experience.</h2>' +
      '  <p class="pramiq-consent-body">' +
      "    When you visit our website, it may store or retrieve information on your browser, mostly in the form of cookies. " +
      "    Some cookies are essential for the site to function. With your permission, we also use cookies to understand how the site is used and to improve it. " +
      "    You can accept all cookies, reject the non-essential ones, or choose which categories to allow. Your choice does not affect essential cookies, " +
      '    and you can change it at any time using "Cookie Settings" in the footer. To find out more, read our ' +
      '    <a href="/legal/cookie-policy">Cookie Policy</a> and <a href="/legal/privacy-notice">Privacy Notice</a>.' +
      "  </p>" +
      '  <hr class="pramiq-consent-divider" />' +
      '  <div class="pramiq-consent-actions">' +
      '    <button type="button" class="pramiq-consent-link-btn" data-consent-action="customize">Customize cookies</button>' +
      rejectBtnHtml +
      '    <button type="button" class="pramiq-consent-btn-primary" data-consent-action="accept">Accept all cookies</button>' +
      "  </div>" +
      "</div>";

    banner.addEventListener("click", function (e) {
      var target = e.target.closest("[data-consent-action]");
      if (!target) return;
      var action = target.getAttribute("data-consent-action");
      if (action === "accept") {
        saveConsent({ analytics: true, functional: true, marketing: true });
      } else if (action === "reject") {
        saveConsent({ analytics: false, functional: false, marketing: false });
      } else if (action === "customize") {
        openModal(target);
      }
    });

    document.body.appendChild(banner);
    state.bannerEl = banner;

    var heading = banner.querySelector(".pramiq-consent-heading");
    if (heading && typeof heading.focus === "function") {
      setTimeout(function () {
        heading.focus({ preventScroll: true });
      }, 40);
    }
  }

  function hideBanner() {
    if (state.bannerEl && state.bannerEl.parentNode) {
      state.bannerEl.parentNode.removeChild(state.bannerEl);
    }
    state.bannerEl = null;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildCookieTableHtml(categoryKey) {
    var rows = state.cookiesList.filter(function (c) {
      return c.category === categoryKey;
    });
    if (!rows.length) {
      return '<p class="pramiq-consent-cat-desc">No cookies are currently active in this category.</p>';
    }
    var html =
      '<div class="pramiq-consent-cookie-list"><table>' +
      "<thead><tr>" +
      '<th scope="col">Name</th>' +
      '<th scope="col">Provider</th>' +
      '<th scope="col">Purpose</th>' +
      '<th scope="col">Duration</th>' +
      "</tr></thead><tbody>";
    rows.forEach(function (c) {
      html +=
        "<tr>" +
        "<td><code>" + escapeHtml(c.name) + "</code></td>" +
        "<td>" + escapeHtml(c.provider) + "</td>" +
        "<td>" + escapeHtml(c.purpose) + "</td>" +
        "<td>" + escapeHtml(c.duration) + "</td>" +
        "</tr>";
    });
    html += "</tbody></table></div>";
    return html;
  }

  function getFocusableElements(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openModal(openerEl) {
    if (state.modalEl) return;
    state.lastFocusedEl = openerEl || document.activeElement;

    var current = toChoicesObject(state.consent);
    var categories = getActiveCategories();
    var gpc = hasGPC();

    var backdrop = document.createElement("div");
    backdrop.className = "pramiq-consent-backdrop";

    var categoriesHtml = categories
      .map(function (cat, idx) {
        var panelId = "pramiq-cat-panel-" + cat.key;
        var controlHtml = cat.locked
          ? '<span class="pramiq-consent-always-active">Always active</span>'
          : '<label class="pramiq-consent-switch-wrap">' +
            '  <input type="checkbox" role="switch" class="pramiq-consent-switch" data-consent-cat="' +
            cat.key +
            '" ' +
            (current[cat.key] ? "checked" : "") +
            ' aria-label="Allow ' +
            escapeHtml(cat.title) +
            ' cookies" />' +
            "</label>";

        return (
          '<div class="pramiq-consent-cat">' +
          '  <div class="pramiq-consent-cat-head">' +
          '    <button type="button" class="pramiq-consent-cat-toggle-btn" aria-expanded="' +
          (idx === 0 ? "true" : "false") +
          '" aria-controls="' +
          panelId +
          '">' +
          '      <span class="pramiq-consent-chevron" aria-hidden="true">&#9654;</span>' +
          "      <span>" +
          escapeHtml(cat.title) +
          "</span>" +
          "    </button>" +
          controlHtml +
          "  </div>" +
          '  <p class="pramiq-consent-cat-desc">' +
          escapeHtml(cat.description) +
          "</p>" +
          '  <div id="' +
          panelId +
          '" ' +
          (idx === 0 ? "" : "hidden") +
          ">" +
          buildCookieTableHtml(cat.key) +
          "  </div>" +
          "</div>"
        );
      })
      .join("");

    var gpcBanner = gpc
      ? '<div class="pramiq-consent-gpc-note">Your browser is sending a Global Privacy Control (GPC) signal, so Targeting &amp; marketing cookies are disabled by default.</div>'
      : "";

    var rejectModalBtn =
      state.config.showRejectAll !== false
        ? '<button type="button" class="pramiq-consent-modal-btn-outline" data-modal-action="reject">Reject non-essential</button>'
        : "";

    backdrop.innerHTML =
      '<div class="pramiq-consent-modal" role="dialog" aria-modal="true" aria-labelledby="pramiq-consent-modal-title">' +
      '  <div class="pramiq-consent-modal-header">' +
      '    <h2 id="pramiq-consent-modal-title" class="pramiq-consent-modal-title">Cookie preferences</h2>' +
      '    <button type="button" class="pramiq-consent-close" aria-label="Close cookie preferences" data-modal-action="close">&times;</button>' +
      "  </div>" +
      '  <div class="pramiq-consent-modal-body">' +
      '    <p class="pramiq-consent-modal-intro">Choose which cookies you allow. Essential cookies are always on because the site cannot work without them.</p>' +
      gpcBanner +
      categoriesHtml +
      "  </div>" +
      '  <div class="pramiq-consent-modal-footer">' +
      rejectModalBtn +
      '    <button type="button" class="pramiq-consent-modal-btn-outline" data-modal-action="accept">Accept all</button>' +
      '    <button type="button" class="pramiq-consent-btn-primary" data-modal-action="save">Save my choices</button>' +
      "  </div>" +
      "</div>";

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) {
        closeModal(true);
        return;
      }

      var toggleBtn = e.target.closest(".pramiq-consent-cat-toggle-btn");
      if (toggleBtn) {
        var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
        var panel = document.getElementById(toggleBtn.getAttribute("aria-controls"));
        toggleBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) {
          if (expanded) panel.setAttribute("hidden", "");
          else panel.removeAttribute("hidden");
        }
        return;
      }

      var actionEl = e.target.closest("[data-modal-action]");
      if (!actionEl) return;
      var action = actionEl.getAttribute("data-modal-action");
      if (action === "close") {
        closeModal(true);
      } else if (action === "accept") {
        saveConsent({ analytics: true, functional: true, marketing: true });
      } else if (action === "reject") {
        saveConsent({ analytics: false, functional: false, marketing: false });
      } else if (action === "save") {
        var switches = backdrop.querySelectorAll("input[data-consent-cat]");
        var result = { analytics: false, functional: false, marketing: false };
        for (var i = 0; i < switches.length; i++) {
          var k = switches[i].getAttribute("data-consent-cat");
          result[k] = Boolean(switches[i].checked);
        }
        saveConsent(result);
      }
    });

    backdrop.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal(true);
        return;
      }
      if (e.key === "Tab") {
        var dialog = backdrop.querySelector(".pramiq-consent-modal");
        var focusables = getFocusableElements(dialog);
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    document.body.appendChild(backdrop);
    state.modalEl = backdrop;

    var closeBtn = backdrop.querySelector(".pramiq-consent-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(restoreFocus) {
    if (state.modalEl && state.modalEl.parentNode) {
      state.modalEl.parentNode.removeChild(state.modalEl);
    }
    state.modalEl = null;
    if (restoreFocus && state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function setupDomListeners() {
    document.addEventListener("click", function (e) {
      var opener = e.target.closest("[data-open-prefs]");
      if (opener) {
        e.preventDefault();
        openModal(opener);
      }
    });

    if (typeof MutationObserver === "function" && document.body) {
      var observer = new MutationObserver(function () {
        if (state.consent) {
          activateGatedElements(toChoicesObject(state.consent));
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  function loadJsonData(callback) {
    var p1 = fetch(CONFIG_URL)
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .catch(function () {
        return null;
      });
    var p2 = fetch(COOKIES_URL)
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .catch(function () {
        return null;
      });

    Promise.all([p1, p2]).then(function (res) {
      if (res[0]) {
        if (typeof res[0].consentVersion === "number") state.config.consentVersion = res[0].consentVersion;
        if (typeof res[0].cookieLifetimeDays === "number") state.config.cookieLifetimeDays = res[0].cookieLifetimeDays;
        if (typeof res[0].showRejectAll === "boolean") state.config.showRejectAll = res[0].showRejectAll;
        if (res[0].consentLogEndpoint) state.config.consentLogEndpoint = res[0].consentLogEndpoint;
      }
      if (Array.isArray(res[1])) {
        state.cookiesList = res[1];
      }
      callback();
    });
  }

  function init() {
    if (state.initialized) return;
    state.initialized = true;

    loadJsonData(function () {
      var stored = readStoredConsent();
      if (isConsentValid(stored)) {
        state.consent = stored;
        var choices = toChoicesObject(stored);
        updateGoogleConsentMode(choices);
        activateGatedElements(choices);
      } else {
        state.consent = null;
        showBanner();
      }
      setupDomListeners();
    });
  }

  window.PramIQConsent = {
    get: function () {
      return toChoicesObject(state.consent);
    },
    open: function () {
      openModal(document.activeElement);
    },
    has: function (category) {
      if (category === "necessary") return true;
      var choices = toChoicesObject(state.consent);
      return Boolean(choices[category]);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

