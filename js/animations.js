/**
 * ProFlow Plumbing - Scroll-Driven Animations Loader
 */

function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('[data-animate]');
  
  // Accessibility check: Skip scroll translations if users prefer reduced movements
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animatedElements.forEach(el => el.classList.add('animated'));
    return;
  }
  
  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target); // Trigger once
      }
    });
  }, {
    threshold: 0.1,  // Trigger when 10% visible
    rootMargin: '0px 0px -50px 0px' // Offset to trigger slightly before coming into review viewport
  });
  
  animatedElements.forEach(el => {
    animationObserver.observe(el);
  });
}

// Attach globally for dynamic rendering modules to trigger checks on dynamic injections
window.initScrollAnimations = initScrollAnimations;
