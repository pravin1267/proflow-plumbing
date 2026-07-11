/**
 * ProFlow Plumbing - Render Footer Component
 */

async function initFooter() {
  const companyData = await loadJSON('data/company.json');
  const navData = await loadJSON('data/navigation.json');
  const target = document.getElementById('site-footer');
  
  if (!target || !companyData || !navData) {
    console.error("Unable to execute Footer initialization.");
    return;
  }
  
  // Columns Rendering
  let quickLinksHTML = '';
  navData.forEach(item => {
    quickLinksHTML += `
      <li class="footer-link-item">
        <a href="${item.href}">${escapeHTML(item.label)}</a>
      </li>
    `;
  });
  
  let hoursHTML = '';
  companyData.hours.forEach(hour => {
    hoursHTML += `
      <div style="font-size: 14px; margin-bottom: var(--space-2);">
        <strong style="color: var(--color-bg-white); font-weight:600; display:block;">${escapeHTML(hour.days)}</strong>
        <span style="color: var(--color-text-muted);">${escapeHTML(hour.time)}</span>
      </div>
    `;
  });
  
  target.className = "footer";
  target.innerHTML = `
    <div class="container footer-grid">
      <!-- Brand & Socials -->
      <div class="footer-column brand-column">
        <img src="assets/images/logo/logo.svg" alt="${escapeHTML(companyData.name)} light logo" width="220" height="50">
        <p class="footer-desc">${escapeHTML(companyData.aboutShort)}</p>
        <div class="footer-socials">
          <a class="social-icon" href="${companyData.socials.facebook}" aria-label="Facebook Link" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          <a class="social-icon" href="${companyData.socials.twitter}" aria-label="Twitter Link" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
          </a>
          <a class="social-icon" href="${companyData.socials.instagram}" aria-label="Instagram Link" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" stroke-width="2"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="currentColor" stroke-width="2"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" stroke-width="2"></line></svg>
          </a>
        </div>
      </div>
      
      <!-- Navigation Links -->
      <div class="footer-column">
        <h3 class="footer-title">Navigation</h3>
        <ul class="footer-links-list">
          ${quickLinksHTML}
        </ul>
      </div>
      
      <!-- Operations Hours -->
      <div class="footer-column">
        <h3 class="footer-title">Office Hours</h3>
        <div class="hours-list">
          ${hoursHTML}
        </div>
      </div>
      
      <!-- Contact Details -->
      <div class="footer-column">
        <h3 class="footer-title">Get In Touch</h3>
        <div class="footer-info-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span>${escapeHTML(companyData.address.display)}</span>
        </div>
        <div class="footer-info-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
          <span>
            Office: <a href="tel:${companyData.phone.replace(/\D/g,'')}" style="color:var(--color-bg-light); text-decoration:underline;">${escapeHTML(companyData.phone)}</a><br>
            Emergency: <strong style="color: #F87171;"><sup>24/7</sup> <a href="tel:${companyData.emergencyPhone.replace(/\D/g,'')}">${escapeHTML(companyData.emergencyPhone)}</a></strong>
          </span>
        </div>
        <div class="footer-info-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          <span>${escapeHTML(companyData.email)}</span>
        </div>
      </div>
    </div>
    
    <div class="container footer-bottom">
      <p>&copy; ${new Date().getFullYear()} ${escapeHTML(companyData.name)}. All Rights Reserved. | Licensed &amp; Insured.</p>
      <p style="font-size:11px; opacity:0.75;">${escapeHTML(companyData.licenseNumber)}</p>
    </div>
  `;
}
