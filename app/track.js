/* ═══════════════════════════════════════════════════════════════
   AIOS — Analytics Tracker v2.2
   Izseko: lapas apmeklējumi, pogu klikšķi, ierīce, referrer, UTM
   Nav cookies · Nav 3rd party · Minimāls footprint
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Session ID ────────────────────────────────────────────────
  let sid = sessionStorage.getItem('aios_sid');
  if (!sid) {
    sid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    sessionStorage.setItem('aios_sid', sid);
  }

  // ── Konteksts ─────────────────────────────────────────────────
  const PAGE     = location.pathname.split('/').pop() || 'index.html';
  const UA       = navigator.userAgent;
  const REFERRER = document.referrer
    ? (/^https?:\/\//.test(document.referrer)
        ? new URL(document.referrer).hostname
        : document.referrer)
    : '';

  // ── UTM parametri (no URL) ─────────────────────────────────────
  const _sp  = new URLSearchParams(location.search);
  const UTM  = {
    source:   (_sp.get('utm_source')   || '').slice(0, 100),
    medium:   (_sp.get('utm_medium')   || '').slice(0, 100),
    campaign: (_sp.get('utm_campaign') || '').slice(0, 200),
  };

  function getDevice() {
    if (/Mobi|Android|iPhone|iPod|BlackBerry|IEMobile/i.test(UA)) return 'mobile';
    if (/iPad|Tablet|PlayBook/i.test(UA)) return 'tablet';
    return 'desktop';
  }
  const DEVICE = getDevice();

  // ── Endpoint ──────────────────────────────────────────────────
  const isLocal  = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  const ENDPOINT = isLocal ? '/api/track' : '/api/track.php';

  // ── Sūtīt notikumu ────────────────────────────────────────────
  window.AIOS_TRACK = function (type, data) {
    const payload = {
      type,
      ts:           new Date().toISOString(),
      sid,
      page:         PAGE,
      device:       DEVICE,
      referrer:     REFERRER,
      ua:           UA.slice(0, 250),
      utm_source:   UTM.source   || undefined,
      utm_medium:   UTM.medium   || undefined,
      utm_campaign: UTM.campaign || undefined,
      ...(data || {}),
    };
    fetch(ENDPOINT, {
      method:    'POST',
      headers:   { 'Content-Type': 'application/json' },
      body:      JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {/* silent */});
  };

  // ── Auto: lapas apmeklējums ───────────────────────────────────
  AIOS_TRACK('page_view', {});

  // ── Auto: pogu klikšķi — [data-track="..."] ──────────────────
  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-track]');
    if (el) {
      AIOS_TRACK('cta_click', { label: el.dataset.track });
    }
  });

  // ── Auto: iziet no lapas + laiks uz lapas ─────────────────────
  const t0 = Date.now();
  window.addEventListener('beforeunload', function () {
    AIOS_TRACK('page_exit', { duration: Math.round((Date.now() - t0) / 1000) });
  });

})();
