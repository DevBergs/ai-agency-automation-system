/**
 * AIOS — Vides konfigurācija
 * ► Pirms deploy uz serveri: nomainīt ENV uz 'production'
 */
const ENV = 'production'; // ← 'local' | 'production'  ⚠️ nomainīt uz 'production' pirms deploy

window.AIOS_CONFIG = {
  apiSubmit: ENV === 'production' ? '/api/form.php'         : '/api/extract',
  trackUrl:  ENV === 'production' ? '/api/track.php'        : '/api/track',
  homeUrl:   ENV === 'production' ? '/'                     : '../brand/index.html',
  faqUrl:    ENV === 'production' ? '/#faq'                 : '../brand/index.html#faq',
};

// Auto-inject: atjaunina iezīmētās saites lapā
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-href-home]').forEach(function (el) { el.href = AIOS_CONFIG.homeUrl; });
  document.querySelectorAll('[data-href-faq]').forEach(function (el)  { el.href = AIOS_CONFIG.faqUrl;  });
});
