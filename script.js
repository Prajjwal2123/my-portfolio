// =====================================================
// Footer year
// =====================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =====================================================
// Mobile nav toggle
// =====================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// =====================================================
// Active nav link on scroll
// =====================================================
const sections = document.querySelectorAll('main section[id], header[id]');
const navAnchors = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

sections.forEach(s => sectionObserver.observe(s));

// =====================================================
// Scroll reveal for cards / stats / sections
// =====================================================
const revealTargets = document.querySelectorAll(
  '.job, .project-card, .stat, .pipeline-stage, .pub-card, .skill-group, .contact-item, .edu-card, .achievements-list li'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in-view'), i * 40);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => revealObserver.observe(el));

// =====================================================
// Hero terminal typing effect
// =====================================================
const terminalLines = [
  { type: 'prompt', text: '$ whoami' },
  { type: 'out', text: 'Prajjwal Sharma — ML Engineer & CS Undergrad' },
  { type: 'prompt', text: '$ cat current_role.txt' },
  { type: 'out', text: 'Celebal Excellence Intern @ Celebal Technologies' },
  { type: 'prompt', text: '$ cat research.txt' },
  { type: 'out', text: 'Research Intern @ MNIT Jaipur — IEEE manuscript in prep' },
  { type: 'prompt', text: '$ python metrics.py --model ips_v2' },
  { type: 'key', text: '{ "f1_score": 0.88, "false_positive_reduction": "~30%" }' },
  { type: 'prompt', text: '$ _' },
];

const terminalBody = document.getElementById('terminalBody');
let lineIndex = 0;
let charIndex = 0;
let currentLineEl = null;

function typeTerminal() {
  if (lineIndex >= terminalLines.length) return;

  const line = terminalLines[lineIndex];

  if (charIndex === 0) {
    currentLineEl = document.createElement('div');
    currentLineEl.className = line.type;
    terminalBody.appendChild(currentLineEl);
  }

  if (charIndex < line.text.length) {
    currentLineEl.textContent += line.text.charAt(charIndex);
    charIndex++;
    const speed = line.type === 'prompt' ? 45 : 12;
    setTimeout(typeTerminal, speed);
  } else {
    lineIndex++;
    charIndex = 0;
    setTimeout(typeTerminal, line.type === 'prompt' ? 250 : 450);
  }
}

// Start typing once the hero terminal scrolls into view (or immediately on load)
const terminalObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      typeTerminal();
      terminalObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

terminalObserver.observe(document.querySelector('.hero-terminal'));

// =====================================================
// Nav background intensifies on scroll
// =====================================================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.borderBottomColor = window.scrollY > 40
    ? 'rgba(79, 216, 196, 0.15)'
    : 'transparent';
});
