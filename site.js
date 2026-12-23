const ham = document.getElementById('hamburger');
const links = document.getElementById('nav-links');
const nav = document.querySelector('.nav');
if (ham && links && nav) {
  ham.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    nav.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    nav.classList.remove('open');
    ham.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
