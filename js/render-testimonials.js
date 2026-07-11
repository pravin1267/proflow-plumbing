/**
 * ProFlow Plumbing - Testimonials Render Component
 */

/**
 * Creates HTML string for a testimonial card.
 * @param {object} item
 * @returns {string} HTML string
 */
function createTestimonialCardHTML(item) {
  return `
    <div class="card testimonial-card" data-animate="fade-in-up">
      <div class="review-meta">
        <img class="avatar" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)} client photo" width="50" height="50" loading="lazy">
        <div class="user-info">
          <strong class="user-name">${escapeHTML(item.name)}</strong>
          <span class="user-loc">${escapeHTML(item.location)}</span>
        </div>
      </div>
      <div class="stars" aria-label="${item.rating} stars rating">
        ${renderStarRating(item.rating)}
      </div>
      <p class="review-text">"${escapeHTML(item.text)}"</p>
    </div>
  `;
}

/**
 * Renders testimonials list grid on testimonials.html.
 * Generates an aggregate score summary card at the top.
 */
async function renderAllTestimonials() {
  const testimonials = await loadJSON('data/testimonials.json');
  const container = document.getElementById('testimonials-grid');
  const summaryContainer = document.getElementById('testimonials-summary');
  
  if (!container || !testimonials) return;
  
  // Render Aggregated summary card first
  if (summaryContainer) {
    const totalCount = testimonials.length;
    const avgScore = (testimonials.reduce((sum, item) => sum + item.rating, 0) / totalCount).toFixed(1);
    
    // Star counts categories
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    testimonials.forEach(t => counts[t.rating] = (counts[t.rating] || 0) + 1);
    
    let barsHTML = '';
    [5, 4, 3, 2, 1].forEach(sk => {
      const percentage = totalCount ? Math.round((counts[sk] / totalCount) * 100) : 0;
      barsHTML += `
        <div class="rating-bar-row">
          <span class="bar-star-lbl">${sk} Star</span>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${percentage}%;"></div>
          </div>
          <span class="bar-percent">${percentage}%</span>
        </div>
      `;
    });
    
    summaryContainer.innerHTML = `
      <div class="rating-summary-card" data-animate="fade-in-up">
        <div class="summary-score-box">
          <span class="summary-avg-num">${avgScore}</span>
          <div class="summary-stars">
            ${renderStarRating(parseFloat(avgScore))}
          </div>
          <span class="summary-reviews-count">Based on ${totalCount} Verified Reviews</span>
        </div>
        
        <div class="rating-bars-wrap">
          ${barsHTML}
        </div>
      </div>
    `;
  }
  
  // Render Cards list
  let html = '';
  testimonials.forEach(item => {
    html += createTestimonialCardHTML(item);
  });
  container.innerHTML = html;
}

/**
 * Creates an interactive carousel slideshow on index.html.
 */
async function renderTestimonialsCarousel() {
  const testimonials = await loadJSON('data/testimonials.json');
  const sliderTrack = document.getElementById('carousel-track');
  const carouselContainer = document.getElementById('carousel-viewport');
  
  if (!sliderTrack || !carouselContainer || !testimonials) return;
  
  let slideIndex = 0;
  
  // Build slide panels
  let slidesHTML = '';
  testimonials.forEach(item => {
    slidesHTML += `
      <div class="carousel-slide" style="flex: 0 0 100%; max-width: 100%; padding: var(--space-4);">
        ${createTestimonialCardHTML(item)}
      </div>
    `;
  });
  
  sliderTrack.innerHTML = slidesHTML;
  sliderTrack.style.display = 'flex';
  sliderTrack.style.transition = 'transform var(--transition-slow)';
  
  // Create navigation indicators overlays
  const dotsContainer = document.getElementById('carousel-dots');
  if (dotsContainer) {
    let dotsHTML = '';
    testimonials.forEach((_, idx) => {
      dotsHTML += `<button class="carousel-dot ${idx === 0 ? 'active' : ''}" aria-label="Go to testimonial slide ${idx + 1}" data-slide="${idx}"></button>`;
    });
    dotsContainer.innerHTML = dotsHTML;
    
    const dotsBtn = dotsContainer.querySelectorAll('.carousel-dot');
    dotsBtn.forEach(dot => {
      dot.addEventListener('click', () => {
        slideIndex = parseInt(dot.getAttribute('data-slide'), 10);
        updateCarousel();
      });
    });
  }
  
  function updateCarousel() {
    sliderTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
    
    if (dotsContainer) {
      const dotsBtn = dotsContainer.querySelectorAll('.carousel-dot');
      dotsBtn.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === slideIndex);
      });
    }
  }
  
  // Next / Prev control clicks
  const nextBtn = document.getElementById('carousel-next');
  const prevBtn = document.getElementById('carousel-prev');
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      slideIndex = (slideIndex + 1) % testimonials.length;
      updateCarousel();
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      slideIndex = (slideIndex - 1 + testimonials.length) % testimonials.length;
      updateCarousel();
    });
  }
  
  // Auto rotation
  let autoTimer = setInterval(() => {
    slideIndex = (slideIndex + 1) % testimonials.length;
    updateCarousel();
  }, 6000);
  
  // Pause auto-rotation on mouse hover
  carouselContainer.addEventListener('mouseenter', () => clearInterval(autoTimer));
  carouselContainer.addEventListener('mouseleave', () => {
    autoTimer = setInterval(() => {
      slideIndex = (slideIndex + 1) % testimonials.length;
      updateCarousel();
    }, 6000);
  });
}
