// ═══════════════════════════════════════════════════
//  Moiz Uddin — Wii Edition Portfolio
// ═══════════════════════════════════════════════════

// ── Theme (Wii is always light — toggle does nothing visual,
//    but we keep the button functional for consistency) ──
const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = document.getElementById('theme-icon');
const html        = document.documentElement;

// Wii theme: always light palette, no dark mode
themeIcon.className = 'fas fa-gamepad';

themeToggle.addEventListener('click', () => {
  // Easter egg: clicking theme toggle plays a little Wii animation
  themeToggle.style.transform = 'rotate(360deg)';
  themeToggle.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
  setTimeout(() => {
    themeToggle.style.transform = '';
  }, 400);
});

// ── Mobile Menu ──────────────────────────────────────
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu    = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('show');
  mobileMenu.classList.toggle('show', !isOpen);
  mobileMenuBtn.querySelector('i').className = isOpen ? 'fas fa-bars' : 'fas fa-times';
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('show');
    mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    mobileMenu.classList.remove('show');
    mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
  }
});

// ── Smooth Scroll ─────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({ top: target.offsetTop - 60, behavior: 'smooth' });
    }
  });
});

// ── Active Nav ────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');
const navbar    = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

// ── Typing Animation ──────────────────────────────────
const typedEl = document.getElementById('typed-text');
const phrases  = [
  'Software Engineer',
  'ML Enthusiast',
  'Full-Stack Developer',
  'Cloud Architect',
  'Problem Solver'
];

let pIdx = 0, cIdx = 0, deleting = false, speed = 100;

function type() {
  const phrase = phrases[pIdx];
  if (deleting) {
    typedEl.textContent = phrase.substring(0, cIdx - 1);
    cIdx--;
    speed = 45;
  } else {
    typedEl.textContent = phrase.substring(0, cIdx + 1);
    cIdx++;
    speed = 100;
  }

  if (!deleting && cIdx === phrase.length) { deleting = true; speed = 2200; }
  else if (deleting && cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; speed = 400; }

  setTimeout(type, speed);
}

setTimeout(type, 1200);

// ── Particles — Wii-style soft blue-white bubbles ─────
const canvas = document.getElementById('particles-canvas');
const ctx    = canvas.getContext('2d');

canvas.width  = window.innerWidth;
canvas.height = window.innerHeight;

class Bubble {
  constructor() { this.reset(true); }

  reset(init = false) {
    this.x    = Math.random() * canvas.width;
    this.y    = init ? Math.random() * canvas.height : canvas.height + 20;
    this.r    = Math.random() * 6 + 2;
    this.vx   = (Math.random() - 0.5) * 0.4;
    this.vy   = -(Math.random() * 0.5 + 0.2);
    this.a    = Math.random() * 0.18 + 0.04;
    // Mix of Wii white, blue-light, and grey
    const pick = Math.random();
    if (pick < 0.5)      { this.r1 = 255; this.g1 = 255; this.b1 = 255; }  // white
    else if (pick < 0.8) { this.r1 = 90;  this.g1 = 170; this.b1 = 247; }  // blue-light
    else                 { this.r1 = 200; this.g1 = 210; this.b1 = 230; }  // grey-blue
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) this.reset();
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    // Glossy bubble gradient
    const grad = ctx.createRadialGradient(
      this.x - this.r * 0.35, this.y - this.r * 0.35, this.r * 0.1,
      this.x, this.y, this.r
    );
    grad.addColorStop(0, `rgba(255,255,255,${this.a * 1.8})`);
    grad.addColorStop(0.5, `rgba(${this.r1},${this.g1},${this.b1},${this.a})`);
    grad.addColorStop(1, `rgba(${this.r1},${this.g1},${this.b1},0)`);
    ctx.fillStyle = grad;
    ctx.fill();
  }
}

let bubbles = [];

function initBubbles() {
  bubbles = [];
  const count = Math.min(60, Math.floor((canvas.width * canvas.height) / 14000));
  for (let i = 0; i < count; i++) bubbles.push(new Bubble());
}

function animateBubbles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  bubbles.forEach(b => { b.update(); b.draw(); });
  requestAnimationFrame(animateBubbles);
}

initBubbles();
animateBubbles();

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    initBubbles();
  }, 150);
}, { passive: true });

// ── Scroll Reveal ─────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Skill Bars ────────────────────────────────────────
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('animate')) {
      entry.target.classList.add('animate');
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-item').forEach(item => skillObserver.observe(item));

// ── Stat Counters ─────────────────────────────────────
function animateCounter(el, target, suffix, duration = 1600) {
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el   = entry.target;
      const text = el.textContent.trim();
      if (text.includes('%'))   animateCounter(el, parseInt(text), '%');
      else if (text.includes('K+')) animateCounter(el, parseInt(text), 'K+');
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-value').forEach(el => statObserver.observe(el));

// ── Wii Channel hover bounce ──────────────────────────
// (handled by CSS, but add a click ripple for fun)
document.querySelectorAll('.wii-channel').forEach(ch => {
  ch.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect   = this.getBoundingClientRect();
    ripple.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(47,141,228,0.18);
      width:0;height:0;
      left:${e.clientX - rect.left}px;
      top:${e.clientY - rect.top}px;
      transform:translate(-50%,-50%);
      animation:channelRipple 0.5s ease-out forwards;
      pointer-events:none;
      z-index:10;
    `;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

// Inject ripple keyframes once
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes channelRipple {
    to { width: 200px; height: 200px; opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// ── Scroll-to-Top ─────────────────────────────────────
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('show', window.scrollY > 500);
}, { passive: true });

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Contact Form ──────────────────────────────────────
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const name    = document.getElementById('name').value;
  const email   = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  window.location.href = `mailto:uddin.moiz@gmail.com?subject=Portfolio%20Contact%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

  const existing = contactForm.querySelector('.success-message');
  if (existing) existing.remove();

  const msg = document.createElement('div');
  msg.className = 'success-message';
  msg.innerHTML = '▶ Opening your email client...';
  contactForm.appendChild(msg);

  setTimeout(() => { contactForm.reset(); msg.remove(); }, 3500);
});

// ── Easter Egg: Konami Code ───────────────────────────
let konamiBuffer = [];
const konamiSeq  = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

document.addEventListener('keydown', e => {
  konamiBuffer.push(e.key);
  konamiBuffer = konamiBuffer.slice(-10);
  if (konamiBuffer.join(',') === konamiSeq.join(',')) triggerWiiEaster();
});

function triggerWiiEaster() {
  // Wii startup flash
  const flash = document.createElement('div');
  flash.style.cssText = `
    position:fixed;inset:0;background:white;z-index:9999;
    pointer-events:none;animation:wiiFlash 1s ease forwards;
  `;
  document.body.appendChild(flash);

  const style = document.createElement('style');
  style.textContent = `@keyframes wiiFlash { 0%{opacity:0} 20%{opacity:0.9} 100%{opacity:0} }`;
  document.head.appendChild(style);

  setTimeout(() => { flash.remove(); style.remove(); }, 1000);

  for (let i = 0; i < 80; i++) spawnStar();
}

function spawnStar() {
  const el = document.createElement('div');
  const colors = ['#2f8de4','#5aaef7','#ffffff','#f5c200','#e03030'];
  const c = colors[Math.floor(Math.random() * colors.length)];
  el.textContent = '★';
  Object.assign(el.style, {
    position: 'fixed',
    fontSize: (Math.random() * 16 + 10) + 'px',
    color: c,
    left: Math.random() * window.innerWidth + 'px',
    top: '-20px',
    zIndex: '9999',
    pointerEvents: 'none',
    textShadow: `0 0 8px ${c}`,
  });
  document.body.appendChild(el);
  const anim = el.animate([
    { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
    { transform: `translateY(${window.innerHeight + 30}px) rotate(${Math.random()*720}deg)`, opacity: 0 }
  ], { duration: Math.random() * 2500 + 1500, easing: 'cubic-bezier(0.25,0.46,0.45,0.94)' });
  anim.onfinish = () => el.remove();
}

// ── Console ───────────────────────────────────────────
console.log('%c🎮 Welcome to the Wii Edition!', 'font-size:18px;font-weight:900;color:#2f8de4;font-family:sans-serif;');
console.log('%cMoiz Uddin — uddin.moiz@gmail.com', 'font-size:13px;color:#636878;');
console.log('%c→ github.com/ziowm', 'font-size:12px;color:#4caf50;');
console.log('%c(Try the Konami code for a surprise ↑↑↓↓←→←→BA)', 'font-size:10px;color:#9da3b0;font-style:italic;');

window.addEventListener('load', () => document.body.classList.add('loaded'));
