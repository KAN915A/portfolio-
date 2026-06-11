// ── Custom cursor ──
const curDot  = document.getElementById('curDot');
const curRing = document.getElementById('curRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  curDot.style.left = mx + 'px';
  curDot.style.top  = my + 'px';
});
(function lerpCursor() {
  rx += (mx - rx) * 0.1;
  ry += (my - ry) * 0.1;
  curRing.style.left = rx + 'px';
  curRing.style.top  = ry + 'px';
  requestAnimationFrame(lerpCursor);
})();

// ── Boot preloader ──
const boot      = document.getElementById('boot');
const bootPct   = document.getElementById('bootPct');
const bootFill  = document.getElementById('bootFill');
const bootLog   = document.getElementById('bootLog');
const hud       = document.getElementById('hud');

const LOG_LINES = [
  { t: 0,   text: '[02%] DNS_LOOKUP : RESOLVING HOST...' },
  { t: 180, text: '[04%] DNS_LOOKUP : HOST RESOLVED → 192.168.1337' },
  { t: 400, text: '[07%] HANDSHAKE_INIT : ESTABLISHING SSL TUNNEL...' },
  { t: 620, text: '[09%] HANDSHAKE_ACK : SECURE CHANNEL VERIFIED' },
  { t: 820, text: '[12%] FETCH_MANIFEST : REQUESTING BUILD METADATA...', red: true },
  { t: 1050,text: '[28%] ASSET_LOAD : LOADING PROFILE MODULES...' },
  { t: 1300,text: '[45%] INIT_RUNTIME : COMPILING EXPERIENCE ENGINE...' },
  { t: 1600,text: '[67%] DATA_INJECT : INJECTING PORTFOLIO DATA...', red: true },
  { t: 1850,text: '[88%] FINAL_CHECK : RUNNING INTEGRITY SCAN...' },
  { t: 2100,text: '[100%] DEPLOY_READY : SYSTEM ONLINE ✓', red: true },
];

let booting = true;
function runBoot() {
  let pct = 0;
  const start = performance.now();
  const duration = 2600;

  LOG_LINES.forEach(({ t, text, red }) => {
    setTimeout(() => {
      const line = document.createElement('span');
      line.className = 'log-line' + (red ? ' red' : '');
      line.textContent = text;
      bootLog.appendChild(line);
      bootLog.scrollTop = bootLog.scrollHeight;
    }, t);
  });

  function tick(now) {
    const elapsed = now - start;
    pct = Math.min(elapsed / duration * 100, 100);
    bootPct.textContent = 'PROGRESS ' + Math.floor(pct) + '%';
    bootFill.style.width = pct + '%';
    if (pct < 100) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(finishBoot, 500);
    }
  }
  requestAnimationFrame(tick);
}

function finishBoot() {
  boot.classList.add('hide');
  setTimeout(() => {
    boot.style.display = 'none';
    hud.classList.add('visible');
    booting = false;
    initReveal();
  }, 700);
}

// ── Menu ──
const menuBtn     = document.getElementById('menuBtn');
const menuOverlay = document.getElementById('menuOverlay');
const menuClose   = document.getElementById('menuClose');

menuBtn.addEventListener('click', () => menuOverlay.classList.toggle('open'));
menuClose.addEventListener('click', () => menuOverlay.classList.remove('open'));
menuOverlay.querySelectorAll('.menu-link').forEach(a => {
  a.addEventListener('click', () => menuOverlay.classList.remove('open'));
});

// ── Scroll reveal ──
function initReveal() {
  // Add reveal class to key elements
  const targets = [
    ...document.querySelectorAll('.sec-num-title'),
    ...document.querySelectorAll('.hero-name'),
    ...document.querySelectorAll('.hero-tagline'),
    ...document.querySelectorAll('.hero-desc'),
    ...document.querySelectorAll('.btn-red'),
    ...document.querySelectorAll('.about-text'),
    ...document.querySelectorAll('.about-meta'),
    ...document.querySelectorAll('.about-aside'),
    ...document.querySelectorAll('.cap-card'),
    ...document.querySelectorAll('.edu-row'),
    ...document.querySelectorAll('.skills-col'),
    ...document.querySelectorAll('.contact-step'),
    ...document.querySelectorAll('.contact-orb'),
  ];

  targets.forEach((el, i) => {
    el.classList.add('reveal');
  });

  // Stagger siblings
  document.querySelectorAll('.cap-card').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.1) + 's';
  });
  document.querySelectorAll('.skills-col').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.12) + 's';
  });
  document.querySelectorAll('.edu-row').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.1) + 's';
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        // Animate skill bars when skills section enters
        if (entry.target.classList.contains('skills-col')) {
          entry.target.querySelectorAll('.skill-bar').forEach(bar => {
            bar.classList.add('animated');
          });
        }
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => io.observe(el));
}

// ── Glitch title effect ──
const heroName = document.querySelector('.hero-name');
if (heroName) {
  // Set data-text for CSS pseudo glitch layers
  heroName.setAttribute('data-text', heroName.textContent);

  function triggerGlitch() {
    heroName.classList.add('glitch-active');
    setTimeout(() => heroName.classList.remove('glitch-active'), 400);
    setTimeout(triggerGlitch, 3500 + Math.random() * 5000);
  }
  setTimeout(triggerGlitch, 3000);
}

// ── Tagline lines staggered entry ──
document.querySelectorAll('.tagline-line').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateX(-20px)';
  el.style.transition = `opacity .6s ease ${.8 + i * .15}s, transform .6s ease ${.8 + i * .15}s`;
  setTimeout(() => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  }, (800 + i * 150));
});

// ── Scanline overlay ──
const scanline = document.createElement('div');
scanline.style.cssText = `
  position:fixed;inset:0;z-index:600;pointer-events:none;
  background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.03) 2px,rgba(0,0,0,0.03) 4px);
`;
document.body.appendChild(scanline);

// ── Boot ──
runBoot();
