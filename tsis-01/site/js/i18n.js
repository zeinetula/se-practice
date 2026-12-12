/* Language switching (FR-06, AC-02).
   Every visible text carries data-i18n="key"; this script fills it from i18n/<lang>.json.
   Order of choice: ?lang= in the address, then localStorage, then the browser language, then English.
   The English text written in the HTML stays as the fallback if JavaScript or the fetch fails. */
(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var STORE_KEY = "lang";
  // Folder that holds js/ and i18n/, worked out from this script's own address,
  // so the same code works on the 404 page at any depth.
  var ROOT = new URL("../", document.currentScript.src);
  var dict = {};

  function valid(code) {
    return LANGS.indexOf(code) !== -1 ? code : null;
  }

  function readStore() {
    try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }

  function writeStore(code) {
    try { localStorage.setItem(STORE_KEY, code); } catch (e) { /* private mode: the ?lang= link still works */ }
  }

  function initialLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    var fromBrowser = (navigator.language || "").slice(0, 2).toLowerCase();
    return valid(fromUrl) || valid(readStore()) || valid(fromBrowser) || "en";
  }

  function t(key) {
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  function fill(code) {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var text = t(el.getAttribute("data-i18n"));
      if (text !== null) el.textContent = text;
    });
    // data-i18n-attr="aria-label:nav.label" (several pairs are separated by ";")
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var text = t((parts[1] || "").trim());
        if (text !== null) el.setAttribute(parts[0].trim(), text);
      });
    });

    var page = document.body.getAttribute("data-page");
    var title = t("meta." + page + ".title");
    var desc = t("meta." + page + ".desc");
    if (title) document.title = title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && desc) meta.setAttribute("content", desc);
    document.documentElement.lang = code;

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === code));
    });

    // Internal links carry the language, so the next page opens in it even without localStorage.
    document.querySelectorAll("a[href]").forEach(function (a) {
      var url = new URL(a.getAttribute("href"), location.href);
      if (url.origin !== location.origin || !/\.html$/.test(url.pathname)) return;
      url.searchParams.set("lang", code);
      a.href = url.href;
    });

    // Keep the visitor on the same page; only the ?lang= part of the address changes.
    var here = new URL(location.href);
    here.searchParams.set("lang", code);
    history.replaceState(null, "", here.pathname + here.search + here.hash);

    document.dispatchEvent(new CustomEvent("i18n:ready", { detail: { lang: code } }));
  }

  function load(code, animate) {
    return fetch(new URL("i18n/" + code + ".json", ROOT))
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        dict = data;
        writeStore(code);
        // On a button press the texts cross-fade (View Transitions API, where the browser has it).
        // The first fill on page load is not animated, and reduced motion turns it off too.
        var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (animate && document.startViewTransition && !calm) {
          document.documentElement.classList.add("lang-switch");
          var vt = document.startViewTransition(function () { fill(code); });
          vt.finished.finally(function () { document.documentElement.classList.remove("lang-switch"); });
        } else {
          fill(code);
        }
      })
      .catch(function () {
        // Graceful failure: keep whatever text is on the page and say nothing alarming.
        document.documentElement.classList.add("i18n-failed");
      });
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lang]");
    if (btn && btn.getAttribute("aria-pressed") !== "true") load(btn.getAttribute("data-lang"), true);
  });

  window.I18N = { t: t, load: load };
  load(initialLang());
})();
