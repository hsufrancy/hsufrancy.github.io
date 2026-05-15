// ===== NAVBAR: add scrolled class =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
let drawer = document.querySelector('.nav-drawer');

if (!drawer) {
  drawer = document.createElement('div');
  drawer.className = 'nav-drawer';
  const links = [
    ['#about', 'About'],
    ['#experience', 'Experience'],
    ['#projects', 'Projects'],
    ['#education', 'Education'],
    ['#contact', 'Contact'],
  ];
  links.forEach(([href, label], i) => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = `0${i + 1}. ${label}`;
    a.addEventListener('click', () => {
      drawer.classList.remove('open');
      hamburger.classList.remove('open');
    });
    drawer.appendChild(a);
  });
  document.body.appendChild(drawer);
}

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  drawer.classList.toggle('open');
});

// Close drawer on outside click
document.addEventListener('click', (e) => {
  if (drawer.classList.contains('open') &&
      !drawer.contains(e.target) &&
      !hamburger.contains(e.target)) {
    drawer.classList.remove('open');
    hamburger.classList.remove('open');
  }
});

// ===== TYPING EFFECT =====
const phrases = [
  'ML/AI Engineer',
  'Data Scientist',
];

const typedEl = document.getElementById('typed-text');
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
let pauseTimeout = null;

function type() {
  const current = phrases[phraseIdx];

  if (isDeleting) {
    charIdx--;
    typedEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      pauseTimeout = setTimeout(type, 400);
      return;
    }
    pauseTimeout = setTimeout(type, 50);
  } else {
    charIdx++;
    typedEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      isDeleting = true;
      pauseTimeout = setTimeout(type, 1800);
      return;
    }
    pauseTimeout = setTimeout(type, 90);
  }
}

setTimeout(type, 600);

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger cards in a grid
        const siblings = Array.from(entry.target.parentElement.children)
          .filter(c => c.classList.contains('reveal'));
        const idx = siblings.indexOf(entry.target);
        const delay = (idx % 3) * 80;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => observer.observe(el));

// ===== ACTIVE NAV LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}`
            ? 'var(--accent)'
            : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => sectionObserver.observe(s));

// ===== SMOOTH ANCHOR OFFSET (account for fixed nav) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
