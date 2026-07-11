/**
 * ProFlow Plumbing - Render Gallery Component
 */

async function initGallery() {
  const galleryData = await loadJSON('data/gallery.json');
  const gridContainer = document.getElementById('gallery-grid');
  const filtersContainer = document.getElementById('gallery-filters');
  
  if (!gridContainer || !galleryData) return;
  
  let currentFilteredList = [...galleryData];
  let activeImageIndex = 0;
  
  // Set up categories filter list buttons dynamically
  const categories = ["all", ...new Set(galleryData.map(item => item.category.toLowerCase()))];
  
  if (filtersContainer) {
    let filtersHTML = '';
    categories.forEach(cat => {
      const activeClass = (cat === 'all') ? 'active' : '';
      const displayLabel = cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ');
      filtersHTML += `
        <button class="filter-btn ${activeClass}" data-filter="${escapeHTML(cat)}">${escapeHTML(displayLabel)}</button>
      `;
    });
    filtersContainer.innerHTML = filtersHTML;
  }
  
  // Renders the image nodes
  function renderGalleryGrid(items) {
    let gridHTML = '';
    items.forEach((item, index) => {
      gridHTML += `
        <div class="gallery-item" data-index="${index}" data-animate="fade-in-up">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" loading="lazy">
          <div class="gallery-overlay">
            <span class="gallery-overlay-cat">${escapeHTML(item.category)}</span>
            <h4 class="gallery-overlay-title">${escapeHTML(item.alt)}</h4>
            <div class="gallery-overlay-zoom">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                <line x1="11" y1="8" x2="11" y2="14"></line>
                <line x1="8" y1="11" x2="14" y2="11"></line>
              </svg>
            </div>
          </div>
        </div>
      `;
    });
    gridContainer.innerHTML = gridHTML;
    
    // Bind click events on cards to fire up Lightbox
    const cards = gridContainer.querySelectorAll('.gallery-item');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const index = parseInt(card.getAttribute('data-index'), 10);
        openLightbox(index);
      });
    });
    
    // Refresh transitions
    if (window.initScrollAnimations) {
      window.initScrollAnimations();
    }
  }
  
  renderGalleryGrid(currentFilteredList);
  
  // Event listeners for category buttons
  if (filtersContainer) {
    const buttons = filtersContainer.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterVal = btn.getAttribute('data-filter');
        if (filterVal === 'all') {
          currentFilteredList = [...galleryData];
        } else {
          currentFilteredList = galleryData.filter(item => item.category.toLowerCase() === filterVal);
        }
        renderGalleryGrid(currentFilteredList);
      });
    });
  }
  
  // Dynamic Lightbox Creation and Appending
  let lightboxEl = document.getElementById('lightbox-modal');
  if (!lightboxEl) {
    lightboxEl = document.createElement('div');
    lightboxEl.id = 'lightbox-modal';
    lightboxEl.className = 'lightbox';
    lightboxEl.innerHTML = `
      <button class="lightbox-close" aria-label="Close Lightbox">&times;</button>
      <button class="lightbox-nav lightbox-prev" aria-label="Previous Image">&#10094;</button>
      <div class="lightbox-content">
        <img class="lightbox-img" src="" alt="">
        <div class="lightbox-caption"></div>
      </div>
      <button class="lightbox-nav lightbox-next" aria-label="Next Image">&#10095;</button>
    `;
    document.body.appendChild(lightboxEl);
  }
  
  const lImage = lightboxEl.querySelector('.lightbox-img');
  const lCaption = lightboxEl.querySelector('.lightbox-caption');
  const btnClose = lightboxEl.querySelector('.lightbox-close');
  const btnPrev = lightboxEl.querySelector('.lightbox-prev');
  const btnNext = lightboxEl.querySelector('.lightbox-next');
  
  function openLightbox(index) {
    activeImageIndex = index;
    updateLightboxContent();
    lightboxEl.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scroll
    
    // Attach keyboard listener
    document.addEventListener('keydown', handleLightboxKeys);
  }
  
  function closeLightbox() {
    lightboxEl.classList.remove('active');
    document.body.style.overflow = ''; // Release scroll
    document.removeEventListener('keydown', handleLightboxKeys);
  }
  
  function navigateLightbox(dir) {
    activeImageIndex = (activeImageIndex + dir + currentFilteredList.length) % currentFilteredList.length;
    updateLightboxContent();
  }
  
  function updateLightboxContent() {
    const item = currentFilteredList[activeImageIndex];
    if (!item) return;
    
    lImage.src = item.image;
    lImage.alt = item.alt;
    lCaption.innerHTML = `<strong>${escapeHTML(item.alt)}</strong><br>${escapeHTML(item.caption || '')}`;
  }
  
  function handleLightboxKeys(e) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  }
  
  // Close / Nav Click bindings
  btnClose.addEventListener('click', closeLightbox);
  btnPrev.addEventListener('click', () => navigateLightbox(-1));
  btnNext.addEventListener('click', () => navigateLightbox(1));
  lightboxEl.addEventListener('click', (e) => {
    if (e.target === lightboxEl) {
      closeLightbox();
    }
  });
}
