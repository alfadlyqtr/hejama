(function(){
  const TOP_PX = 0; // stick to very top
  const MAX_W = 760;
  const SITE_NAME = 'welcome to hijama.qa';
  // No nav links for the top component — logo + language button only

  const css = `
  .top-header{position:fixed;left:0;right:0;top:${TOP_PX}px !important;bottom:auto !important;z-index:2147483647;display:flex;justify-content:center;pointer-events:auto;transform:translateZ(0);will-change:transform}
  .top-header .mh-wrap{width:100%;max-width:${MAX_W}px;display:flex;align-items:center;gap:.75rem;padding:.7rem 1rem;border-radius:9999px;background:linear-gradient(90deg,rgba(139,92,246,.25),rgba(20,184,166,.25)),linear-gradient(135deg,rgba(255,255,255,.98),rgba(255,255,255,.9));border:1px solid rgba(255,255,255,.95);box-shadow:0 10px 30px rgba(0,0,0,.15),0 4px 6px rgba(0,0,0,.1),inset 0 1px 0 rgba(255,255,255,.8),inset 0 -1px 0 rgba(0,0,0,.05);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-sizing:border-box;overflow:hidden;margin-top:10px;min-height:56px;height:56px}
  .mh-left,.mh-right{flex:0 0 auto;min-width:48px;display:flex;align-items:center;justify-content:center}
  .mh-badge{width:46px;height:46px;border-radius:9999px;background:#000000;border:2.5px solid #c5a052;box-shadow:0 14px 28px rgba(0,0,0,.36),0 2px 0 rgba(255,255,255,.10) inset,0 -2px 0 rgba(0,0,0,.30) inset, 0 0 0 4px rgba(197,160,82,.28), 0 0 22px rgba(197,160,82,.35);position:relative;overflow:hidden}
  .mh-badge:before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,0) 55%);mix-blend-mode:screen;pointer-events:none}
  .mh-badge:after{content:"";position:absolute;inset:-2px;border-radius:9999px;box-shadow:0 0 0 2px rgba(255,255,255,.42),0 0 26px rgba(197,160,82,.38),0 0 0 5px rgba(197,160,82,.22) inset;pointer-events:none}
  .mh-badge img{width:100%;height:100%;object-fit:contain;border-radius:9999px;display:block;margin:0;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}
  .mh-right .mh-lang{min-width:100px;height:40px;padding:0 .9rem;border-radius:9999px;background:linear-gradient(180deg,#fff 0%,#f6e8c8 52%,#e9d39a 78%,#dfc47d 100%);border:2.5px solid #b88d2f;box-shadow:0 18px 36px rgba(0,0,0,.22),0 8px 20px rgba(197,160,82,.35),
    inset 0 2px 0 rgba(255,255,255,.98), /* top highlight */
    inset 0 -3px 0 rgba(0,0,0,.20),      /* bottom shadow */
    inset 0 0 0 2px rgba(255,255,255,.85), /* inner light rim */
    inset 0 0 0 4px rgba(184,141,47,.22); /* inner gold rim */
    font-weight:900;font-size:.90rem;color:#2b2b2b;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;text-shadow:0 1px 0 rgba(255,255,255,.75)}
  .mh-time{flex:1 1 auto;text-align:center;font-weight:900;color:#ffffff;font-size:1.02rem;letter-spacing:.26px;line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums;text-shadow:0 4px 10px rgba(0,0,0,.60),0 3px 8px rgba(0,0,0,.50),0 2px 4px rgba(0,0,0,.45),0 1px 0 rgba(0,0,0,.50),0 -1px 0 rgba(255,255,255,.10)}
  .mh-time .mh-site{font-weight:1000; color:#ffffff; letter-spacing:.3px; text-shadow:inherit}
  .mh-time .mh-clock{font-weight:900; text-shadow:inherit; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; font-variant-numeric: tabular-nums; display:inline-block; min-width:8ch; letter-spacing:.02em; direction:ltr; unicode-bidi:bidi-override}
  .mh-time .mh-clock .ampm{font-size:.86em; letter-spacing:.02em}
  .mh-time .mh-clock .colon{display:inline-block; width:1ch; text-align:center; animation: mh-blink 1s steps(1, end) infinite}
  @keyframes mh-blink{ 0%,49%{opacity:1} 50%,100%{opacity:.15} }
  @media (max-width:420px){
    .top-header .mh-wrap{padding:.50rem .66rem}
    .mh-right .mh-lang{min-width:74px;font-size:.90rem}
    .mh-time{font-size:.80rem}
  }
  body{padding-top:calc(${TOP_PX}px + 78px)}
  `;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const header = document.createElement('div');
  header.className = 'top-header';
  header.setAttribute('role','navigation');
  header.setAttribute('aria-label','the top');

  const wrap = document.createElement('div');
  wrap.className = 'mh-wrap';

  const left = document.createElement('div');
  left.className = 'mh-left';
  const logoLink = document.createElement('a');
  logoLink.href = '/landing.html#home';
  logoLink.className = 'mh-logo-link';
  logoLink.setAttribute('aria-label','Go to Home');
  const badge = document.createElement('div');
  badge.className = 'mh-badge';
  const img = document.createElement('img');
  img.src = '/uploads/logo.png';
  img.alt = 'hijama';
  badge.appendChild(img);
  logoLink.appendChild(badge);
  left.appendChild(logoLink);

  // Center: live date/time
  const mid = document.createElement('div');
  mid.className = 'mh-time';
  function isArabicLang(){
    try{ return (window.currentLang || localStorage.getItem('lang') || 'en').toLowerCase().startsWith('ar'); }catch(e){ return false; }
  }
  function toArabicDigits(str){
    try{
      return String(str).replace(/[0-9]/g, d => String.fromCharCode('٠'.charCodeAt(0) + Number(d)));
    }catch(e){ return String(str); }
  }
  function formatNow(){
    // Return parts for 12-hour clock with AM/PM; zero-padded for stable width
    try{
      const d = new Date();
      const h24 = d.getHours();
      const h12 = ((h24 % 12) || 12);
      const hh = String(h12).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      const ampm = isArabicLang() ? (h24 >= 12 ? 'م' : 'ص') : (h24 >= 12 ? 'PM' : 'AM');
      return { hh, mm, ampm };
    }catch(e){ return { hh:'12', mm:'00', ampm:'AM' }; }
  }
  // Build layout based on language
  function renderMid(){
    const ar = isArabicLang();
    mid.setAttribute('dir', ar ? 'rtl' : 'ltr');
    if (ar){
      // Clock first then site name for natural RTL flow
      mid.innerHTML = '<span class="mh-clock"><span class="hh"></span><span class="colon">:</span><span class="mm"></span> <span class="ampm"></span></span> — <span class="mh-site">'+SITE_NAME+'</span>';
    } else {
      mid.innerHTML = '<span class="mh-site">'+SITE_NAME+'</span> — <span class="mh-clock"><span class="hh"></span><span class="colon">:</span><span class="mm"></span> <span class="ampm"></span></span>';
    }
  }
  renderMid();
  let clockSpan, hhSpan, mmSpan, ampmSpan;
  function bindClockRefs(){
    clockSpan = mid.querySelector('.mh-clock');
    hhSpan = mid.querySelector('.mh-clock .hh');
    mmSpan = mid.querySelector('.mh-clock .mm');
    ampmSpan = mid.querySelector('.mh-clock .ampm');
  }
  bindClockRefs();
  function tickTime(){
    const t = formatNow();
    if (!t) return;
    if (hhSpan) hhSpan.textContent = t.hh;
    if (mmSpan) mmSpan.textContent = t.mm;
    if (ampmSpan) ampmSpan.textContent = t.ampm;
  }
  tickTime();
  setInterval(tickTime, 1000);

  const right = document.createElement('div');
  right.className = 'mh-right';
  const langBtn = document.createElement('button');
  langBtn.type = 'button';
  langBtn.className = 'mh-lang';
  function updateLangBtn(){
    try{
      var lang = (window.currentLang || localStorage.getItem('lang') || 'en').toLowerCase();
      var isAR = lang.startsWith('ar');
      langBtn.textContent = isAR ? 'English' : 'العربية';
      langBtn.setAttribute('aria-label', isAR ? 'Switch to English' : 'التبديل إلى العربية');
      langBtn.setAttribute('title', isAR ? 'Switch to English' : 'التبديل إلى العربية');
    }catch(e){ langBtn.textContent = 'English'; }
  }
  langBtn.addEventListener('click', function(){
    try{
      var lang = (window.currentLang || localStorage.getItem('lang') || 'en').toLowerCase();
      var next = lang.startsWith('ar') ? 'en' : 'ar';
      if (typeof window.setLang === 'function') {
        window.setLang(next);
      } else {
        localStorage.setItem('lang', next);
        window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: next } }));
      }
    }catch(e){}
  });
  window.addEventListener('langchange', updateLangBtn);
  updateLangBtn();
  right.appendChild(langBtn);

  wrap.appendChild(left); wrap.appendChild(mid); wrap.appendChild(right);
  header.appendChild(wrap);
  document.body.appendChild(header);

  // Re-render middle section on language change so order and digits update
  window.addEventListener('langchange', function(){
    renderMid();
    bindClockRefs();
    tickTime();
  });

  // No icons list to initialize; language toggle handled above
})();
