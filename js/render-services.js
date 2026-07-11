/**
 * ProFlow Plumbing - Render Services Component
 */

/**
 * Creates HTML template string for a single service card.
 * @param {object} service
 * @returns {string} HTML string
 */
function createServiceCardHTML(service) {
  return `
    <div class="card service-card" data-animate="fade-in-up">
      <img class="service-card-icon" src="${escapeHTML(service.icon)}" alt="${escapeHTML(service.title)} icon" width="64" height="64" loading="lazy">
      <h3 class="service-card-title">${escapeHTML(service.title)}</h3>
      <p class="service-card-desc">${escapeHTML(service.shortDescription)}</p>
      <a class="card-link" href="service-detail.html?id=${escapeHTML(service.id)}">Learn More</a>
    </div>
  `;
}

/**
 * Renders the homepage service highlights (first 6 items).
 */
async function renderHomeServices() {
  const services = await loadJSON('data/services.json');
  const container = document.getElementById('home-services-grid');
  
  if (!container) return;
  if (!services) {
    renderFetchError('home-services-grid');
    return;
  }
  
  // Filter featured services
  const featured = services.filter(s => s.featured).slice(0, 6);
  
  let html = '';
  featured.forEach(s => {
    html += createServiceCardHTML(s);
  });
  
  container.innerHTML = html;
}

/**
 * Renders the full services index page with text search capabilities.
 */
async function renderAllServices() {
  const services = await loadJSON('data/services.json');
  const container = document.getElementById('services-grid');
  const searchInput = document.getElementById('services-search');
  
  if (!container) return;
  if (!services) {
    renderFetchError('services-grid');
    return;
  }
  
  function displayServices(items) {
    if (items.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-text-muted);">
          <p style="font-size: 1.2rem; font-weight:600;">No services found matching your search.</p>
          <p style="font-size: 0.9rem; margin-top:0.5rem;">Try searching for terms like 'leak', 'drain', or 'heater'.</p>
        </div>
      `;
      return;
    }
    
    let html = '';
    items.forEach(s => {
      html += createServiceCardHTML(s);
    });
    container.innerHTML = html;
    
    // Trigger scroll animations for newly injected cards
    if (window.initScrollAnimations) {
      window.initScrollAnimations();
    }
  }
  
  // Initial display
  displayServices(services);
  
  // Hook up search input event listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const filtered = services.filter(s => 
        s.title.toLowerCase().includes(query) || 
        s.shortDescription.toLowerCase().includes(query) ||
        s.longDescription.toLowerCase().includes(query)
      );
      displayServices(filtered);
    });
  }
}

/**
 * Renders the detail view using query parameter ID.
 * Reads 'service-detail.html?id=leak-repair', sets up page elements, SEO schema, and builds checklists.
 */
async function renderServiceDetail() {
  const serviceId = getUrlParam('id');
  const container = document.getElementById('service-detail-container');
  
  if (!container) return;
  
  const services = await loadJSON('data/services.json');
  if (!services) {
    renderFetchError('service-detail-container', "Failed to load service list database.");
    return;
  }
  
  // Find matching service
  const service = services.find(s => s.id === serviceId);
  
  if (!service) {
    // Service id not found or invalid
    container.innerHTML = `
      <div style="text-align: center; padding: 4rem 1rem;">
        <h2 style="margin-bottom:1rem;">Service Area Not Found</h2>
        <p style="color:var(--color-text-muted); margin-bottom:2rem;">The plumbing solution page you requested could not be resolved in our database.</p>
        <a class="btn btn-primary" href="services.html">Back to All Services</a>
      </div>
    `;
    return;
  }
  
  // Update HTML Page Title & Meta tags for SEO dynamically
  document.title = `${service.title} | ProFlow Plumbing Services`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', service.shortDescription);
  }
  
  // Injects dynamic Service Schema
  const schemaScript = document.createElement('script');
  schemaScript.type = 'application/ld+json';
  schemaScript.text = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "serviceType": "Plumbing",
    "provider": {
      "@type": "LocalBusiness",
      "name": "ProFlow Plumbing"
    },
    "description": service.shortDescription
  });
  document.head.appendChild(schemaScript);
  
  // Tasks Check list rendering
  let tasksHTML = '';
  service.includedTasks.forEach(task => {
    tasksHTML += `
      <div class="task-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${escapeHTML(task)}</span>
      </div>
    `;
  });
  
  // Related services (excluding current one)
  const related = services.filter(s => s.id !== serviceId).slice(0, 3);
  let relatedHTML = '';
  related.forEach(r => {
    relatedHTML += createServiceCardHTML(r);
  });
  
  // Paint main template
  container.innerHTML = `
    <!-- Detail Content -->
    <div class="detail-grid">
      <!-- Left Column - Image & Descriptions -->
      <div class="detail-img-box" data-animate="fade-in-left">
        <!-- Renders the service icon as a wide diagram visual -->
        <div style="background-color: var(--color-bg-white); border: 1.5px solid var(--color-border); border-radius: var(--border-radius-lg); padding: 5rem 3rem; text-align: center; margin-bottom: 2rem;">
          <img src="${escapeHTML(service.icon)}" alt="${escapeHTML(service.title)} visual illustration" style="width: 140px; height: 140px; margin: 0 auto;" width="140" height="140">
        </div>
        <p class="detail-desc">${escapeHTML(service.longDescription)}</p>
      </div>
      
      <!-- Right Column - Specifications & Checklist -->
      <div class="detail-info" data-animate="fade-in-right">
        <h2 class="detail-title">${escapeHTML(service.title)}</h2>
        <div class="pricing-warning-box">
          <strong>Upfront Price Guide Note</strong>
          <p>${escapeHTML(service.pricingNote)}</p>
        </div>
        
        <h3 class="detail-subtitle">What's Included:</h3>
        <div class="tasks-checklist">
          ${tasksHTML}
        </div>
        
        <div style="display:flex; flex-direction:column; gap:16px;">
          <a class="btn btn-emergency" href="tel:18005550190">Call 24/7 Outage Response</a>
          <a class="btn btn-secondary" href="contact.html?service=${escapeHTML(service.id)}">Schedule Service appointment</a>
        </div>
      </div>
    </div>
    
    <!-- Related services panel -->
    <div class="related-services-section">
      <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--space-8); text-align: center;">Other Specialized Plumbing Services</h3>
      <div class="grid grid-3">
        ${relatedHTML}
      </div>
    </div>
  `;
}
