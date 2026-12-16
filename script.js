const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.textContent = opened ? '✕' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
const toast = document.querySelector('.toast');
document.querySelector('.copy-btn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('+995 577 733 477');
    toast.textContent = 'ტელეფონის ნომერი დაკოპირდა';
  } catch {
    toast.textContent = '+995 577 733 477';
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});
