// Clance brand (owner 2026-12-22; colours taken from tryclance.com). Official wordmark: assets/clance-wordmark.png.
window.BRAND = {
  name: 'Clance',
  tagline: 'Every regular has a rhythm.',
  closingLine: 'Stop guessing when your customers are planning to leave.',
  url: 'tryclance.com',
  logoFile: 'assets/logo.png', // official mark; a fallback mark is drawn if missing

  colors: {
    primary: '#3a3a3a', bg: '#0a0a0b', paper: '#efeeea', muted: '#b4b2ad', accent: '#ff7a45',   // official brand colour (UI chrome, logo)
    primaryDark: '#222222',
    ink: '#111111',       // dark text / wordmark
    healthy: '#3dbb74',
    attention: '#f2b441',
    risk: '#ec5f4f',
    screen: '#f4f1ea',    // app background
  },

  // Feature names shown on screen. Only features listed in the brief are used.
  nav: ['Client Health', 'Inbox', 'Bookings', 'Reviews', 'Loyalty', 'Payments', 'Reports', 'Automations'],
};

// Every canvas draw uses the site's near-black and off-white instead of pure black and white.
(() => { const MAP = { '#000': '#0a0a0b', '#000000': '#0a0a0b', '#fff': '#efeeea', '#ffffff': '#efeeea' }; const P = CanvasRenderingContext2D.prototype;
  for (const k of ['fillStyle', 'strokeStyle']) { const d = Object.getOwnPropertyDescriptor(P, k); Object.defineProperty(P, k, { get: d.get, set(v) { d.set.call(this, typeof v === 'string' ? MAP[v.toLowerCase()] || v : v); }, configurable: true }); } })();
