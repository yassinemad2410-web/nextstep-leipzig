'use strict';
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#main-nav');
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    menu.focus();
  }
});

function schoolWebsite(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

const schoolCourses = window.NEXTSTEP_SCHOOL_COURSE_URLS || {};
document.querySelectorAll('[data-school-course]').forEach(link => {
  const key = link.dataset.schoolCourse;
  const approvedURL = schoolWebsite(schoolCourses[key]);
  if (approvedURL) link.href = approvedURL;
});

// Besuch aus einem Beitrag (?von=instagram, ?von=tiktok, ?von=linkedin): ruhige Ansicht ohne Menue, mit einer Aktion.
if (new URLSearchParams(window.location.search).has('von')) document.documentElement.classList.add('kampagne17');
