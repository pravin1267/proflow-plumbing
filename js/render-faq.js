/**
 * ProFlow Plumbing - FAQ Accordion Rendering
 */

async function initFAQ() {
  const faqData = await loadJSON('data/faq.json');
  const container = document.getElementById('faq-accordion-outer');
  
  if (!container || !faqData) return;
  
  let html = '';
  
  faqData.forEach((item, index) => {
    const itemId = `faq-panel-${index}`;
    const triggerId = `faq-trigger-${index}`;
    
    html += `
      <div class="faq-item" data-animate="fade-in-up">
        <button id="${triggerId}" class="faq-trigger" aria-expanded="false" aria-controls="${itemId}">
          <span>${escapeHTML(item.question)}</span>
          <span class="faq-icon" aria-hidden="true"></span>
        </button>
        <div id="${itemId}" class="faq-panel" role="region" aria-labelledby="${triggerId}">
          <div class="faq-content">
            <p>${escapeHTML(item.answer)}</p>
          </div>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
  
  // Attach Toggle Listeners
  const triggers = container.querySelectorAll('.faq-trigger');
  
  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const itemNode = trigger.closest('.faq-item');
      
      // Close other accordions option (gives clean accordion experience)
      triggers.forEach(otherTrigger => {
        if (otherTrigger !== trigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          const otherPanelId = otherTrigger.getAttribute('aria-controls');
          const otherPanel = document.getElementById(otherPanelId);
          if (otherPanel) {
            otherPanel.style.maxHeight = null;
          }
          otherTrigger.closest('.faq-item').classList.remove('active');
        }
      });
      
      // Toggle current panel
      if (isExpanded) {
        trigger.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
        itemNode.classList.remove('active');
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + "px"; // Dynamic sizing
        itemNode.classList.add('active');
      }
    });
  });
  
  // Refresh scroll animations
  if (window.initScrollAnimations) {
    window.initScrollAnimations();
  }
}
