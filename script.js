/* AsanApp landing — language toggle, nav state, scroll reveal */
(function () {
  'use strict';
  var root = document.documentElement;

  /* ---------- language (EN default, RU via data-ru) ---------- */
  var nodes = document.querySelectorAll('[data-ru]');
  nodes.forEach(function (el) { el.setAttribute('data-en', el.innerHTML.trim()); });

  function setLang(lang) {
    nodes.forEach(function (el) {
      el.innerHTML = el.getAttribute(lang === 'ru' ? 'data-ru' : 'data-en');
    });
    root.lang = lang;
    document.title = lang === 'ru'
      ? 'AsanApp — Учи английский шаг за шагом'
      : 'AsanApp — Learn English step by step';
    try { localStorage.setItem('asanapp-lang', lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('asanapp-lang'); } catch (e) {}
  var nav = (navigator.language || 'en').toLowerCase();
  var initial = saved || (/^(ru|kk|ky|uz|be|uk)/.test(nav) ? 'ru' : 'en');
  if (initial !== 'en') setLang(initial);

  document.getElementById('langBtn').addEventListener('click', function () {
    setLang(root.lang === 'ru' ? 'en' : 'ru');
  });

  /* ---------- nav shadow on scroll ---------- */
  var navEl = document.getElementById('nav');
  function onScroll() { navEl.classList.toggle('is-scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    root.classList.add('reveal-all');
  }
  /* failsafe: never leave content hidden */
  setTimeout(function () { root.classList.add('reveal-all'); }, 5000);

  /* ---------- year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
