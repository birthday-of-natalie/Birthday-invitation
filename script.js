const opening = document.getElementById('opening');
const openButton = document.getElementById('openButton');
const soundButton = document.getElementById('soundButton');
const music = document.getElementById('music');
const confetti = document.getElementById('confetti');

function burst() {
  const colors = ['#c8a05a','#f2c9ce','#bda5d1','#fff4dc','#d67886'];
  for (let i = 0; i < 55; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti'; piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length]; piece.style.setProperty('--drift', `${(Math.random() - .5) * 190}px`);
    piece.style.animationDelay = `${Math.random() * .35}s`; confetti.appendChild(piece);
    setTimeout(() => piece.remove(), 2700);
  }
}
openButton.addEventListener('click', () => { opening.classList.add('opened'); burst(); music.play().then(() => soundButton.classList.add('playing')).catch(() => {}); });
soundButton.addEventListener('click', () => {
  if (music.paused) music.play().then(() => soundButton.classList.add('playing'));
  else { music.pause(); soundButton.classList.remove('playing'); }
});
const target = new Date('2026-08-15T18:30:00+01:00').getTime();
function updateCountdown() { const distance = Math.max(0, target - Date.now()); const s = Math.floor(distance / 1000); const vals = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60]; ['days','hours','minutes','seconds'].forEach((id,i) => document.getElementById(id).textContent = String(vals[i]).padStart(2,'0')); }
updateCountdown(); setInterval(updateCountdown, 1000);
const observer = new IntersectionObserver(entries => entries.forEach(entry => {if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}), {threshold:.16});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
