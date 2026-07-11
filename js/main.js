/**
 * ProFlow Plumbing - Central Orchestrator & Router
 * 
 * =========================================================================
 * ASSET OPTIMIZATION GUIDELINES (README-style Note)
 * =========================================================================
 * For peak performance, visual clarity, and low cumulative layout shift (CLS):
 * 
 * 1. Image Format Standard:
 *    - Use vector SVG for logos, service symbols, and graphics where possible.
 *    - Use WebP (lossy for photos, lossless for details) with fallback JPEG.
 * 
 * 2. Recommended Specifications:
 *    - Hero background: 1600px x 900px (WebP, ~150KB maximum)
 *    - Gallery Images: 600px x 400px (Aspect Ratio 3:2, optimized WebP, ~50KB)
 *    - Team Headshots / Testimonials Avatars: 300px x 300px (1:1 center cropped, WebP, ~20KB)
 *    - Favicon: SVG vector format or standard 32px x 32px ICO file.
 * 
 * 3. Accessibility Elements:
 *    - Always specify width & height attributes directly on markup images to reserve blocks.
 *    - Provide descriptive, keyword-enriched alt text (non-redundant).
 * =========================================================================
 */

document.addEventListener('DOMContentLoaded', async () => {
  // Load Global Components
  await initHeader();
  await initFooter();
  
  // Page Specific Router Logic
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  try {
    if (currentPage === 'index.html') {
      await renderHomeServices();
      await renderTestimonialsCarousel();
    } else if (currentPage === 'about.html') {
      await initAboutPage();
    } else if (currentPage === 'services.html') {
      await renderAllServices();
    } else if (currentPage === 'service-detail.html') {
      await renderServiceDetail();
    } else if (currentPage === 'gallery.html') {
      await initGallery();
    } else if (currentPage === 'testimonials.html') {
      await renderAllTestimonials();
    } else if (currentPage === 'faq.html') {
      await initFAQ();
    } else if (currentPage === 'contact.html') {
      await initContact();
    }
  } catch (error) {
    console.error("Router Initialization Error:", error);
  }
  
  // Run scroll observers (animations.js)
  if (window.initScrollAnimations) {
    window.initScrollAnimations();
  }
});

/**
 * Renders company profiles, values list, and team cards dynamically on about.html
 */
async function initAboutPage() {
  const companyData = await loadJSON('data/company.json');
  if (!companyData) return;
  
  // 1. Populate long story text
  const storyText = document.getElementById('about-story-p');
  if (storyText) {
    storyText.innerText = companyData.aboutLong;
  }
  
  // 2. Populate Core values grid
  const valuesGrid = document.getElementById('about-values-grid');
  if (valuesGrid && companyData.values) {
    let valuesHTML = '';
    companyData.values.forEach(val => {
      valuesHTML += `
        <div class="card value-card" data-animate="fade-in-up">
          <div style="width: 48px; height: 48px; border-radius: 50%; background-color: rgba(14, 165, 233, 0.1); color: var(--color-accent); display:flex; align-items:center; justify-content:center; margin-bottom: var(--space-4);">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          </div>
          <h3 style="font-size: var(--font-size-lg); margin-bottom: var(--space-2);">${escapeHTML(val.title)}</h3>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted);">${escapeHTML(val.text)}</p>
        </div>
      `;
    });
    valuesGrid.innerHTML = valuesHTML;
  }
  
  // 3. Populate Team Grid
  const teamGrid = document.getElementById('about-team-grid');
  if (teamGrid && companyData.team) {
    let teamHTML = '';
    companyData.team.forEach(member => {
      teamHTML += `
        <div class="card team-card" data-animate="fade-in-up" style="display:flex; flex-direction:column; align-items:center; text-align:center;">
          <img src="${escapeHTML(member.image)}" alt="${escapeHTML(member.name)} headshot" width="100" height="100" style="width:100px; height:100px; border-radius:50%; margin-bottom:var(--space-4); border: 2px solid var(--color-border);" loading="lazy">
          <h3 style="font-size: var(--font-size-lg); margin-bottom:var(--space-1);">${escapeHTML(member.name)}</h3>
          <span style="display:block; font-size:var(--font-size-xs); font-weight:700; color:var(--color-accent); text-transform:uppercase; margin-bottom:var(--space-3);">${escapeHTML(member.role)}</span>
          <p style="font-size:var(--font-size-sm); color:var(--color-text-muted);">${escapeHTML(member.bio)}</p>
        </div>
      `;
    });
    teamGrid.innerHTML = teamHTML;
  }
}
