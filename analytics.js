// Privacy-friendly page-view counter: no names, email addresses, IP collection,
// fingerprints, or query-string tracking are added by this script.
(() => {
  const cfg = window.FORKED_ANALYTICS_CONFIG;
  if (!cfg?.SUPABASE_URL || !cfg?.SUPABASE_ANON_KEY || cfg.SUPABASE_URL.includes('YOUR-PROJECT')) return;
  let sessionId = localStorage.getItem('forked_analytics_session');
  if (!sessionId) {
    sessionId = (crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`);
    localStorage.setItem('forked_analytics_session', sessionId);
  }
  const url = `${cfg.SUPABASE_URL.replace(/\/$/, '')}/rest/v1/visits`;
  fetch(url, {
    method: 'POST',
    headers: {
      'apikey': cfg.SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${cfg.SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify({ session_id: sessionId, page_path: location.pathname || '/' }),
    keepalive: true
  }).catch(() => {});
})();
