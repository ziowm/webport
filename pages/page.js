// ── Wii page shared JS ──────────────────────────────────────────

// Back button flash
document.querySelectorAll('.back-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    const href = this.getAttribute('href');
    // White flash overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;z-index:99999;
      background:white;opacity:0;pointer-events:all;
      transition:opacity 0.12s ease;
    `;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => {
      overlay.style.opacity = '1';
      setTimeout(() => window.location.href = href, 160);
    });
  });
});

// Hover sound on interactive elements
function playWiiHover() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.start(); osc.stop(ctx.currentTime + 0.12);
  } catch(e) {}
}

document.querySelectorAll('.back-btn, .btn').forEach(el => {
  el.addEventListener('mouseenter', playWiiHover);
});
