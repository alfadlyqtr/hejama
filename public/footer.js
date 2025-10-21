(function(){
  try{
    const PHONE_CALL = '+97450171707';
    const MAPS_URL = 'https://maps.app.goo.gl/rPHLmvRjdh7hVLXPA';
    const IG_URL = 'https://www.instagram.com/zeyad_marwa_physiotherapy';
    const FB_URL = 'https://www.facebook.com/share/1Baz17Q4aN/';
    const TT_URL = 'https://www.tiktok.com/@hijama.qa';

    function makeFooterHTML(){
      return `
      <div class="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-400/70 via-teal-400/70 to-violet-400/70 pointer-events-none"></div>
      <div class="max-w-5xl mx-auto flex flex-col items-center justify-center text-center gap-4">
        <div class="flex flex-col items-center">
          <div class="text-xs font-semibold text-slate-600 opacity-80 text-center mb-2" data-i18n="footer.follow">Follow us</div>
          <div class="flex items-center gap-3">
            <a href="${IG_URL}" target="_blank" rel="noopener" aria-label="Instagram" class="group p-3 rounded-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-lg" style="background:linear-gradient(135deg,#f58529,#dd2a7b,#8134af,#515bd4);">
              <i data-lucide="instagram" class="w-5 h-5 text-white"></i>
            </a>
            <a href="${FB_URL}" target="_blank" rel="noopener" aria-label="Facebook" class="group p-3 rounded-2xl bg-[#1877f2] transition-all duration-300 transform hover:scale-110 hover:shadow-lg" style="box-shadow: 0 4px 12px rgba(24,119,242,0.3);">
              <i data-lucide="facebook" class="w-5 h-5 text-white"></i>
            </a>
            <a href="${TT_URL}" target="_blank" rel="noopener" aria-label="TikTok" class="group p-3 rounded-2xl bg-black transition-all duration-300 transform hover:scale-110 hover:shadow-lg" style="box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
              <i data-lucide="music" class="w-5 h-5 text-white"></i>
            </a>
            <a href="tel:${PHONE_CALL}" aria-label="Call" class="group p-3 rounded-2xl bg-emerald-500 transition-all duration-300 transform hover:scale-110 hover:shadow-lg" style="box-shadow: 0 4px 12px rgba(16,185,129,0.35);">
              <i data-lucide="phone" class="w-5 h-5 text-white"></i>
            </a>
            <a href="${MAPS_URL}" target="_blank" rel="noopener" aria-label="Google Maps" class="group p-3 rounded-2xl bg-[#4285F4] transition-all duration-300 transform hover:scale-110 hover:shadow-lg" style="box-shadow: 0 4px 12px rgba(66,133,244,0.35);">
              <i data-lucide="map-pin" class="w-5 h-5 text-white"></i>
            </a>
          </div>
        </div>
        <div class="text-sm text-gray-500 text-center" id="site-footer-copy">
          <span data-i18n="footer.copy">© 2025 Zeyad & Marwa Physiotherapy · Made by</span>
          <a href="https://tmw.qa" target="_blank" rel="noopener" class="font-semibold text-violet-600 hover:text-violet-700 transition">TMW</a>
        </div>
      </div>`;
    }

    function applyFooter(){
      // Find all existing footers and keep only one
      var allFooters = Array.from(document.querySelectorAll('footer'));
      var footer = allFooters[0];
      if (!footer){
        footer = document.createElement('footer');
        document.body.appendChild(footer);
      }
      // Remove any duplicate footers beyond the first
      if (allFooters.length > 1){
        for (var i = 1; i < allFooters.length; i++){
          allFooters[i].remove();
        }
      }
      // Unify footer styles across all pages
      footer.className = 'relative px-5 pt-6 pb-8 bg-white border-t border-slate-200';
      footer.innerHTML = makeFooterHTML();
      // Ensure footer is the last element in main (or body)
      var container = document.querySelector('main') || document.body;
      if (container && footer.parentElement !== container) {
        container.appendChild(footer);
      } else if (container && footer !== container.lastElementChild) {
        container.appendChild(footer);
      }
      if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
    }

    if (document.readyState === 'loading'){
      document.addEventListener('DOMContentLoaded', applyFooter);
    } else {
      applyFooter();
    }
  }catch(e){ /* no-op */ }
})();
