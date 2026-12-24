/* Legal pages: language button and translations. Shares the saved language with the homepage. */
(function () {
  "use strict";
  let lang = "en";
  const SCRIPT_FONT = { ar: "Baloo Bhaijaan 2", ur: "Baloo Bhaijaan 2", fa: "Baloo Bhaijaan 2", bn: "Baloo Da 2", ru: "Science Gothic" };
  async function langRenders(l) {
    const family = SCRIPT_FONT[l];
    if (!family || !document.fonts) return true;
    const sample = Object.values(window.SA_LEGAL[l] || {}).join("").slice(0, 300);
    try {
      const faces = await document.fonts.load(`16px "${family}"`, sample);
      return faces.length > 0 && document.fonts.check(`16px "${family}"`, sample);
    } catch (e) { return false; }
  }
  async function setLang(l) {
    if (l !== "en" && !(await langRenders(l))) l = "en";
    return l;
  }
  setLang(localStorage.getItem("sa-lang") || "en").then(l => { lang = window.SA_LEGAL[l] ? l : "en"; apply(); });

  function apply() {
    const dict = window.SA_LEGAL[lang], en = window.SA_LEGAL.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = ["ar", "ur", "fa"].includes(lang) ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      const v = dict[key] || en[key];
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-lang-opt]").forEach(b =>
      b.setAttribute("aria-current", String(b.dataset.langOpt === lang)));
  }

  document.querySelectorAll("[data-lang-opt]").forEach(b =>
    b.addEventListener("click", () => {
      setLang(b.dataset.langOpt).then(l => { lang = l; localStorage.setItem("sa-lang", lang); apply(); });
    }));

  apply();
})();
