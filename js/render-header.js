/**
 * ProFlow Plumbing - Render Header Component
 */

async function initHeader() {
  const navData = await loadJSON('data/navigation.json');
  const companyData = await loadJSON('data/company.json');
  const target = document.getElementById('site-header');
  
  if (!target || !navData || !companyData) {
    console.error("Unable to execute Header initialization.");
    return;
  }
  
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  
  // Render structure
  let menuItemsHTML = '';
  let drawerItemsHTML = '';
  
  navData.forEach(item => {
    const isActive = (item.href === currentPath) ? 'active' : '';
    // Special highlight for subpage files like service-detail.html matching services.html
    const isServiceActive = (item.href === 'services.html' && currentPath === 'service-detail.html') ? 'active' : '';
    const activeClass = (isActive || isServiceActive) ? 'active' : '';
    
    menuItemsHTML += `
      <li class="desktop-nav-item">
        <a class="desktop-nav-link ${activeClass}" href="${item.href}">${escapeHTML(item.label)}</a>
      </li>
    `;
    
    drawerItemsHTML += `
      <li class="mobile-nav-item">
        <a class="mobile-nav-link ${activeClass}" href="${item.href}">${escapeHTML(item.label)}</a>
      </li>
    `;
  });
  
  target.className = "header-wrap";
  target.innerHTML = `
    <div class="container header-container">
      <a class="logo-link" href="index.html">
        <img src="assets/images/logo/logo.svg" alt="${escapeHTML(companyData.name)} logo" width="220" height="50">
      </a>
      
      <nav class="desktop-nav">
        <ul class="desktop-nav-list">
          ${menuItemsHTML}
        </ul>
      </nav>
      
      <div class="header-actions">
        <a class="nav-phone" href="tel:${companyData.phone.replace(/\D/g,'')}">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
          ${escapeHTML(companyData.phone)}
        </a>
        <a class="btn btn-primary" href="contact.html" style="padding: 0.6rem 1.2rem; font-size: 14px;">Book Online</a>
      </div>
      
      <button class="hamburger-btn" aria-label="Toggle Navigation Drawer" aria-expanded="false" aria-controls="mobile-overlay">
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>
    </div>
    
    <!-- Mobile Drawer Overlay -->
    <div id="mobile-overlay" class="mobile-nav-overlay">
      <div class="mobile-nav-drawer">
        <ul class="mobile-nav-list">
          ${drawerItemsHTML}
        </ul>
        <a class="btn btn-emergency" href="tel:${companyData.emergencyPhone.replace(/\D/g,'')}" style="margin-bottom: var(--space-4);">
          Call Dispatch 24/7
        </a>
        <a class="btn btn-secondary" href="contact.html" style="text-align: center;">Get A Free Quote</a>
      </div>
    </div>
  `;
  
  // Set up Toggle interactions for mobile drawer
  const burger = target.querySelector('.hamburger-btn');
  const overlay = target.querySelector('#mobile-overlay');
  const drawer = target.querySelector('.mobile-nav-drawer');
  
  function toggleDrawer() {
    const isOpened = burger.classList.toggle('active');
    overlay.classList.toggle('active');
    drawer.classList.toggle('active');
    burger.setAttribute('aria-expanded', isOpened.toString());
  }
  
  burger.addEventListener('click', toggleDrawer);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      toggleDrawer();
    }
  });
  
  // Sticky shrinking triggers on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      target.classList.add('scrolled');
    } else {
      target.classList.remove('scrolled');
    }
  });
}
