/**
 * ProFlow Plumbing - Contact Form & Details Loader
 */

async function initContact() {
  const companyData = await loadJSON('data/company.json');
  const servicesData = await loadJSON('data/services.json');
  
  // 1. Populate contact cards
  const addressCard = document.getElementById('contact-address');
  const phoneCard = document.getElementById('contact-phone');
  const hoursCard = document.getElementById('contact-hours');
  
  if (companyData) {
    if (addressCard) {
      addressCard.innerHTML = `
        <div class="contact-detail-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        </div>
        <div class="contact-detail-content">
          <strong>Office HQ Address</strong>
          <p>${escapeHTML(companyData.address.display)}</p>
        </div>
      `;
    }
    
    if (phoneCard) {
      phoneCard.innerHTML = `
        <div class="contact-detail-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        </div>
        <div class="contact-detail-content">
          <strong>Phone Support</strong>
          <p>
            Office: <a href="tel:${companyData.phone.replace(/\D/g,'')}">${escapeHTML(companyData.phone)}</a><br>
            Emergency: <strong style="color:var(--color-emergency);"><a href="tel:${companyData.emergencyPhone.replace(/\D/g,'')}">${escapeHTML(companyData.emergencyPhone)} (24/7)</a></strong>
          </p>
        </div>
      `;
    }
    
    if (hoursCard) {
      let hoursHTML = '';
      companyData.hours.forEach(h => {
        hoursHTML += `${escapeHTML(h.days)}: ${escapeHTML(h.time)}\n`;
      });
      hoursCard.innerHTML = `
        <div class="contact-detail-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        </div>
        <div class="contact-detail-content">
          <strong>Working Hours</strong>
          <p>${escapeHTML(hoursHTML)}</p>
        </div>
      `;
    }
  }
  
  // 2. Populate service dropdown select field
  const serviceDropdown = document.getElementById('contact-service');
  if (serviceDropdown && servicesData) {
    let optionsHTML = '<option value="">-- Choose a Service Option --</option>';
    servicesData.forEach(srv => {
      optionsHTML += `<option value="${escapeHTML(srv.id)}">${escapeHTML(srv.title)}</option>`;
    });
    serviceDropdown.innerHTML = optionsHTML;
    
    // Auto-select based on service id query in URL (e.g. ?service=leak-repair)
    const selectedService = getUrlParam('service');
    if (selectedService) {
      serviceDropdown.value = selectedService;
    }
  }
  
  // 3. Client Validation and Submission
  const form = document.getElementById('booking-form');
  const successBox = document.getElementById('form-success-alert');
  
  if (form) {
    const fields = {
      name: { el: document.getElementById('contact-name'), validator: (val) => val.trim().length > 1 },
      email: { el: document.getElementById('contact-email'), validator: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) },
      phone: { el: document.getElementById('contact-phone-input'), validator: (val) => /^\+?[0-9\s\-()]{10,20}$/.test(val.replace(/\s/g, '')) },
      service: { el: document.getElementById('contact-service'), validator: (val) => val !== "" },
      message: { el: document.getElementById('contact-message'), validator: (val) => val.trim().length > 4 }
    };
    
    // Remove errors on input
    Object.keys(fields).forEach(key => {
      const field = fields[key];
      if (field.el) {
        field.el.addEventListener('input', () => {
          field.el.closest('.form-group').classList.remove('has-error');
        });
      }
    });
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValidForm = true;
      
      Object.keys(fields).forEach(key => {
        const field = fields[key];
        if (!field.el) return;
        
        const value = field.el.value;
        const group = field.el.closest('.form-group');
        
        if (!field.validator(value)) {
          group.classList.add('has-error');
          isValidForm = false;
        } else {
          group.classList.remove('has-error');
        }
      });
      
      if (isValidForm) {
        // Collect form data values
        const payload = {
          name: fields.name.el.value,
          email: fields.email.el.value,
          phone: fields.phone.el.value,
          service: fields.service.el.value,
          message: fields.message.el.value
        };
        
        console.log("Submitting booking quote payload:", payload);
        
        /* 
          CONNECTION NOTE: To connect this plumbing quote form to a real backend / endpoints,
          you would swap this simulation segment with:
          
          fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          })
          .then(res => res.json())
          .then(data => { ... })
        */
        
        // Hide form and display success alert box
        form.style.display = 'none';
        if (successBox) {
          successBox.style.display = 'block';
          // Populate summary text
          successBox.querySelector('.success-client-name').innerText = payload.name;
        }
        
        form.reset();
      }
    });
  }
}
