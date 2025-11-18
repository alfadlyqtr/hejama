// Lightweight, dependency-free i18n
// - Loads /i18n/locales/{lang}/common.json
// - Swaps text for elements with [data-i18n]
// - Exposes window.setLang(lang) and window.t(key)
// - Toggles dir based on language (ar = rtl)

(function(){
  const state = {
    lang: localStorage.getItem('lang') || 'en',
    dict: {}
  };

  // Simple cache helpers
  function cacheKey(lang){ return `i18n:dict:${(lang||'en').toLowerCase()}`; }
  function loadCache(lang){
    try{
      const raw = localStorage.getItem(cacheKey(lang));
      if (!raw) return null;
      return JSON.parse(raw);
    }catch(_){ return null; }
  }
  function saveCache(lang, dict){
    try{
      localStorage.setItem(cacheKey(lang), JSON.stringify(dict||{}));
    }catch(_){ /* ignore quota */ }
  }

  function get(obj, path){
    try{
      return obj[path];
    }catch(e){ return undefined; }
  }

  async function loadDict(lang){
    try{
      const res = await fetch(`/i18n/locales/${lang}/common.json`, { cache:'no-store' });
      if (!res.ok) throw new Error('load failed');
      state.dict = await res.json();
      saveCache(lang, state.dict);
    }catch(e){
      if (lang !== 'en') return loadDict('en');
      state.dict = {};
    }
  }

  function apply(){
    // Process elements with data-i18n-html first (allows HTML content)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = get(state.dict, key);
      if (typeof val === 'string') {
        el.innerHTML = val; // Use innerHTML for these
      }
    });

    // Process standard data-i18n elements (plain text only)
    // Make sure NOT to re-process elements already handled by data-i18n-html
    document.querySelectorAll('[data-i18n]:not([data-i18n-html])').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = get(state.dict, key);
      if (typeof val === 'string') {
        el.textContent = val; // Use textContent for these
      }
    });

    // Attribute translations: elements can declare which attributes to set and the dict key
    document.querySelectorAll('[data-i18n-attr][data-i18n-key]').forEach(el => {
      const attrs = (el.getAttribute('data-i18n-attr') || '').split(',').map(a=>a.trim()).filter(Boolean);
      const key = el.getAttribute('data-i18n-key');
      const val = get(state.dict, key);
      if (typeof val === 'string') {
        attrs.forEach(attr => {
          try { el.setAttribute(attr, val); } catch(e) {}
        });
      }
    });
  }

  function flipDir(){
    try {
      const isRTL = state.lang.startsWith('ar');
      document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
      // Also reflect current language on <html lang="..."> for a11y/SEO
      document.documentElement.lang = state.lang.startsWith('ar') ? 'ar' : 'en';
      document.documentElement.classList.toggle('rtl', isRTL);
    } catch (e) {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = 'en';
      document.documentElement.classList.remove('rtl');
    }
  }

  async function init(){
    // 1) Try cached dict for instant, no-flicker apply
    const cached = loadCache(state.lang);
    if (cached){
      state.dict = cached;
      flipDir();
      apply();
      try{ document.documentElement.classList.remove('i18n-pending'); }catch(_){ }
    }
    // 2) Fetch fresh dict in background and re-apply when ready
    await loadDict(state.lang);
    flipDir();
    apply();
    try{ document.documentElement.classList.remove('i18n-pending'); }catch(_){ }
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: state.lang } }));
  }

  window.setLang = async function(lang){
    state.lang = lang || 'en';
    localStorage.setItem('lang', state.lang);
    window.currentLang = state.lang;
    // Apply cached immediately if available
    const cached = loadCache(state.lang);
    if (cached){
      state.dict = cached;
      flipDir();
      apply();
      try{ document.documentElement.classList.remove('i18n-pending'); }catch(_){ }
    }
    // Then fetch fresh and re-apply
    await loadDict(state.lang);
    flipDir();
    apply();
    try{ document.documentElement.classList.remove('i18n-pending'); }catch(_){ }
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: state.lang } }));
  };

  window.t = function(key){ return get(state.dict, key) || key; };
  window.currentLang = state.lang;

  init();
})();
