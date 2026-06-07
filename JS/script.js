/* THEME TOGGLE */
const html = document.documentElement;
const toggleBtn = document.getElementById('themeToggle');
const icon = document.getElementById('themeIcon');

function applyTheme(t) {
html.setAttribute('data-theme', t);
icon.className = t === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
toggleBtn.title = t === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';

const heroImg = document.querySelector('.hero-img');

if (heroImg) {
    heroImg.src = t === 'dark' ? '../images/img2.png' : '../images/img.png';
    }
}

applyTheme(localStorage.getItem('portfolio-theme') || 'dark');

toggleBtn.addEventListener('click', () => {
const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
applyTheme(next);
localStorage.setItem('portfolio-theme', next);
});

/* CURSOR GLOW */
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
glow.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
});

/* PARTICLES */
const pc = document.getElementById('particles');
for (let i = 0; i < 25; i++) {
const p = document.createElement('div');
p.className = 'particle';
p.style.cssText = `left:${Math.random()*100}%;--dur:${6+Math.random()*8}s;--delay:-${Math.random()*14}s;--drift:${(Math.random()-.5)*120}px;`;
pc.appendChild(p);
}

/* SCROLL ANIMATIONS */
const obs = new IntersectionObserver(entries => {
entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });
document.querySelectorAll('[data-animate]').forEach(el => obs.observe(el));

