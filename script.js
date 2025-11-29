/*
  script.js
  Small JS to handle mobile nav toggle and contact form submission.
*/

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const yearEl = document.getElementById('year');

  // Set current year in footer
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      mainNav.classList.toggle('open');
    });
  }

  // Simple form handling: prevent real submission and show a friendly message
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      // This is a demo-only behavior. For a real site, hook up to email service or backend.
      alert('Thanks, ' + (name || 'there') + '! Your message was received (demo).');
      form.reset();
    });
  }
});
