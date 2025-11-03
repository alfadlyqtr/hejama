// Replace syringe icons with a provided image asset (china.jpg) sized like an icon
(function(){
  var ICON_SRC = '/uploads/need.jpg';

  function createImageIcon(className, attrs){
    var img = document.createElement('img');
    img.src = ICON_SRC;
    img.alt = 'needle';
    // Preserve width/height if present; otherwise let classes (e.g., w-5 h-5) control
    if (attrs && attrs.width){
      var w = parseInt(String(attrs.width), 10); if (!isNaN(w)) img.setAttribute('width', String(w + 8)); else img.setAttribute('width', attrs.width);
    }
    if (attrs && attrs.height){
      var h = parseInt(String(attrs.height), 10); if (!isNaN(h)) img.setAttribute('height', String(h + 8)); else img.setAttribute('height', attrs.height);
    }
    // Ensure it behaves like an inline icon. If caller already specifies object-fit or full sizing, don't override it.
    var hasObjectFit = className && /\bobject-(contain|cover|fill|scale-down|none)\b/.test(className);
    var extra = ' inline-block align-middle' + (hasObjectFit ? '' : ' object-contain');
    if (className){
      var bumped = className
        .replace(/\bw-8\b/g, 'w-10')
        .replace(/\bh-8\b/g, 'h-10')
        .replace(/\bw-7\b/g, 'w-10')
        .replace(/\bh-7\b/g, 'h-10');
      img.setAttribute('class', (bumped + extra).trim());
    }
    else { img.setAttribute('class', extra.trim()); }
    // Fallback size if neither width/height nor Tailwind classes apply
    if (!attrs || (!attrs.width && !attrs.height)){
      // Avoid layout jumps; typical Lucide size is 24
      img.style.width = '32px';
      img.style.height = '32px';
    }
    // Match color backgrounds: since JPG cannot inherit text color, rely on provided asset
    return img;
  }

  function copyCoreAttrs(from, to){
    try{
      if (!from || !to) return;
      // Preserve inline styles and ARIA
      var style = from.getAttribute('style');
      if (style) to.setAttribute('style', style);
      Array.from(from.attributes).forEach(function(a){
        if (/^(aria-|role)/i.test(a.name)) to.setAttribute(a.name, a.value);
      });
    }catch(e){ /* no-op */ }
  }

  function swapIcon(el){
    try{
      if (!el) return;
      // Opt-out: do not replace if explicitly marked
      if ((el.matches && el.matches('[data-no-swap], .no-icon-swap')) || (el.closest && el.closest('[data-no-swap], .no-icon-swap'))){
        return;
      }
      var cls = (el.getAttribute('class') || '').trim();
      var width = el.getAttribute('width');
      var height = el.getAttribute('height');
      var img = createImageIcon(cls, { width: width, height: height });
      copyCoreAttrs(el, img);
      el.replaceWith(img);
    }catch(e){ /* no-op */ }
  }

  function replaceAll(root){
    root = root || document;
    // Target placeholders, rendered Lucide SVGs, and img-based syringe/needle icons
    var nodes = root.querySelectorAll(
      'i[data-lucide="syringe"], svg.lucide-syringe, img.lucide-syringe, [data-lucide="needle"], [data-lucide="needle-cn"], img[src*="china m.svg"], img[alt="needle"]'
    );
    nodes.forEach(function(el){ swapIcon(el); });
  }

  function init(){
    try{
      // Ensure Lucide runs first if available
      if (window.lucide && typeof window.lucide.createIcons === 'function'){
        try{ window.lucide.createIcons(); }catch(e){}
      }
      replaceAll(document);
      // Observe future mutations (icons added or replaced later)
      var mo = new MutationObserver(function(muts){
        muts.forEach(function(m){
          if (m.type === 'childList'){
            m.addedNodes && m.addedNodes.forEach(function(n){
              if (n.nodeType !== 1) return;
              if (n.matches && (n.matches('i[data-lucide="syringe"], svg.lucide-syringe, img.lucide-syringe, [data-lucide="needle"], [data-lucide="needle-cn"], img[src*="china m.svg"], img[alt="needle"]'))){
                swapIcon(n);
              } else if (n.querySelectorAll){
                replaceAll(n);
              }
            });
          }
        });
      });
      mo.observe(document.documentElement || document.body, { childList:true, subtree:true });
    }catch(e){ /* no-op */ }
  }

  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
