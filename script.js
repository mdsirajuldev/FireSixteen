// FIRE SIXTEEN — interactions

// Loader
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 600);
});

// Navbar scroll + active link + scroll progress
const navbar = document.getElementById('navbar');
const progress = document.getElementById('scrollProgress');
const navLinks = document.querySelectorAll('.nav-links a:not(.btn)');
const sections = [...navLinks].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 40);
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (y / h * 100) + '%';

  let current = sections[0]?.id;
  sections.forEach(s => { if (s.getBoundingClientRect().top <= 120) current = s.id; });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navList.classList.toggle('open'));
navList.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navList.classList.remove('open')));

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Counters
const counters = document.querySelectorAll('.num[data-count]');
const countObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const t = setInterval(() => {
      n += step;
      if (n >= target) { n = target; clearInterval(t); }
      el.textContent = n.toLocaleString();
    }, 24);
    countObs.unobserve(el);
  });
}, { threshold: 0.4 });
counters.forEach(c => countObs.observe(c));

// FAQ accordion
document.querySelectorAll('.acc-item').forEach(item => {
  const q = item.querySelector('.acc-q');
  const a = item.querySelector('.acc-a');
  q.addEventListener('click', () => {
    const open = item.classList.toggle('open');
    a.style.maxHeight = open ? a.scrollHeight + 'px' : 0;
  });
});

// Team data
const PLAYERS = [
  { name:'Aarav Khan', num:1, pos:'Captain' },
  { name:'Rohan Das', num:7, pos:'Striker' },
  { name:'Imran Hossain', num:9, pos:'Forward' },
  { name:'Sami Rahman', num:10, pos:'Playmaker' },
  { name:'Tanvir Alam', num:11, pos:'Winger' },
  { name:'Nayem Chowdhury', num:14, pos:'Midfielder' },
  { name:'Faisal Karim', num:16, pos:'Defender' },
  { name:'Zayan Ali', num:18, pos:'Defender' },
  { name:'Rifat Mahmud', num:21, pos:'Goalkeeper' },
  { name:'Sajid Hasan', num:23, pos:'Forward' },
  { name:'Mehedi Islam', num:27, pos:'Midfielder' },
  { name:'Junaid Sarker', num:32, pos:'Striker' },
];
const track = document.getElementById('teamTrack');
function renderPlayers(list){
  track.innerHTML = list.map(p => `
    <div class="player-card">
      <div class="player-num">#${String(p.num).padStart(2,'0')}</div>
      <div class="player-name">${p.name}</div>
      <div class="player-pos">${p.pos}</div>
    </div>`).join('') || '<p style="color:#888;text-align:center;width:100%">No players found.</p>';
}
renderPlayers(PLAYERS);

document.getElementById('playerSearch').addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  renderPlayers(PLAYERS.filter(p => p.name.toLowerCase().includes(q) || String(p.num).includes(q) || p.pos.toLowerCase().includes(q)));
});
document.getElementById('prevBtn').addEventListener('click', () => track.scrollBy({ left:-280, behavior:'smooth' }));
document.getElementById('nextBtn').addEventListener('click', () => track.scrollBy({ left: 280, behavior:'smooth' }));

// Tilt
document.querySelectorAll('.tilt').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) scale(1.02)`;
  });
  el.addEventListener('mouseleave', () => el.style.transform = '');
});

// Particles
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W, H, particles;
function resize(){ W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
resize(); addEventListener('resize', resize);

function initParticles(){
  particles = Array.from({length: 70}, () => ({
    x: Math.random()*W,
    y: Math.random()*H,
    r: Math.random()*2 + .5,
    vy: -(Math.random()*.6 + .2),
    vx: (Math.random()-.5)*.3,
    a: Math.random()*.6 + .2,
    c: Math.random() > .5 ? '255,106,0' : '255,46,46'
  }));
}
initParticles();

function tick(){
  ctx.clearRect(0,0,W,H);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.y < -10) { p.y = H + 10; p.x = Math.random()*W; }
    ctx.beginPath();
    const grd = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*6);
    grd.addColorStop(0, `rgba(${p.c},${p.a})`);
    grd.addColorStop(1, `rgba(${p.c},0)`);
    ctx.fillStyle = grd;
    ctx.arc(p.x,p.y,p.r*6,0,Math.PI*2);
    ctx.fill();
  });
  requestAnimationFrame(tick);
}
tick();
