'use strict';

const header = document.querySelector('.masthead');
const toggle = header.querySelector('.menu-toggle');
const menu = document.getElementById('site-nav');
function setMenu(isOpen) {
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menu.classList.toggle('active', isOpen);
}
header.classList.add('with-menu');
toggle.hidden = false;
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
header.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('active')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
window.matchMedia('(max-width: 780px)').addEventListener('change', () => setMenu(false));

const projects = [...document.querySelectorAll('.project-list details')];
const artwork = document.querySelector('.art');
projects.forEach((project, index) => {
  project.addEventListener('toggle', () => {
    if (!project.open) return;
    for (const other of projects) {
      if (other !== project) other.open = false;
    }
    artwork.dataset.view = String(index);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && artwork.animate) {
      artwork.animate([{opacity: .62}, {opacity: 1}], {duration: 230, easing: 'ease-out'});
    }
  });
});

const copy = document.querySelector('.copy');
const email = document.querySelector('.email a');
const notice = document.querySelector('.email [role="status"]');
let clearNotice;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      notice.textContent = 'Email address copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      notice.textContent = 'Address selected. Use your device’s Copy command.';
    }
    clearTimeout(clearNotice);
    clearNotice = setTimeout(() => { notice.textContent = ''; }, 3500);
  });
}
