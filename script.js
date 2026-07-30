// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const mobileNav = document.querySelector('.mobile-nav');
if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Trigger the necklace line-drawing animation once it scrolls into view
const craftVisual = document.querySelector('.craft-visual');
if (craftVisual && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        craftVisual.classList.add('in-view');
        observer.disconnect();
      }
    });
  }, { threshold: 0.35 });
  observer.observe(craftVisual);
} else if (craftVisual) {
  craftVisual.classList.add('in-view');
}
