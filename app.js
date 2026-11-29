/**
 * JEWELRY SHOWROOM - VANILLA JAVASCRIPT
 * Pure JS without React, Vite, or Webpack.
 */

document.addEventListener('DOMContentLoaded', () => {
  const settings = window.STORE_SETTINGS || {};
  const products = window.CATALOG_PRODUCTS || [];

  let currentMetalFilter = 'All';
  let currentSearchQuery = '';

  // 1. Populate Store Placeholders
  populateStorePlaceholders(settings);

  // 2. Initial Render of Products
  renderProducts();

  // 3. Setup Filter Buttons
  setupFilterButtons();

  // 4. Setup Search Input
  setupSearchInput();

  // 5. Setup Modals
  setupModals();

  // 6. Setup Inquiry Form
  setupInquiryForm();

  // --- Functions ---

  function populateStorePlaceholders(cfg) {
    document.querySelectorAll('.js-shop-name').forEach(el => el.textContent = cfg.shopName || '[SHOP NAME]');
    document.querySelectorAll('.js-shop-address').forEach(el => el.textContent = cfg.locationAddress || '[CITY, COUNTRY; STREET ADDRESS]');
    document.querySelectorAll('.js-shop-phone').forEach(el => el.textContent = cfg.phoneWhatsapp || '[PHONE / WHATSAPP]');
    document.querySelectorAll('.js-shop-email').forEach(el => el.textContent = cfg.email || '[EMAIL]');
    document.querySelectorAll('.js-shop-hours').forEach(el => el.textContent = cfg.openingHours || '[OPENING HOURS]');
    document.querySelectorAll('.js-shop-map').forEach(el => el.textContent = cfg.mapLinkOrCoordinates || '[MAP LINK OR COORDINATES]');
  }

  function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    const filtered = products.filter(p => {
      if (currentMetalFilter !== 'All' && p.metal !== currentMetalFilter) return false;
      if (currentSearchQuery.trim()) {
        const q = currentSearchQuery.toLowerCase();
        const matchTitle = p.name.toLowerCase().includes(q);
        const matchMetal = p.metal.toLowerCase().includes(q);
        const matchPurity = p.purity.toLowerCase().includes(q);
        const matchHallmark = p.hallmarkDetails.toLowerCase().includes(q);
        if (!matchTitle && !matchMetal && !matchPurity && !matchHallmark) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: #ffffff; border: 1px solid var(--border-color);">
          <h3 class="font-serif" style="font-size: 22px; margin-bottom: 8px;">No Pieces Found</h3>
          <p style="font-size: 13px; color: var(--text-muted);">Try clearing your search or selecting a different precious metal filter.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(prod => `
      <div class="product-card" data-id="${prod.id}">
        <div class="card-image-box" onclick="window.openProductDetail('${prod.id}')">
          <img src="${prod.images[0]}" alt="${prod.name}">
          ${prod.isSamplePiece ? '<span class="sample-tag">Sample Piece</span>' : ''}
        </div>
        <div class="card-body">
          <div>
            <div class="card-meta">
              <span class="gold">${prod.metal}</span> · ${prod.purity} · ${prod.category}
            </div>
            <h3 class="card-title font-serif" onclick="window.openProductDetail('${prod.id}')">${prod.name}</h3>
            <p class="card-hallmark">${prod.hallmarkDetails}</p>
          </div>
          <div class="card-footer">
            <div>
              <span class="price-text">${prod.displayPrice || 'Inquire for Price'}</span>
              <span class="price-note">${prod.priceNote || 'Confirmed Showroom Price'}</span>
            </div>
            <button class="btn-inquire-sm" onclick="window.openInquiryModal('${prod.id}')">Enquire</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function setupFilterButtons() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMetalFilter = btn.getAttribute('data-filter') || 'All';
        renderProducts();
      });
    });
  }

  function setupSearchInput() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      renderProducts();
    });
  }

  function setupModals() {
    // Detail Modal
    window.openProductDetail = function(productId) {
      const prod = products.find(p => p.id === productId);
      if (!prod) return;

      const modal = document.getElementById('detail-modal');
      const body = document.getElementById('detail-modal-body');
      
      body.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start;">
          <div>
            <img src="${prod.images[0]}" alt="${prod.name}" style="width: 100%; border: 1px solid var(--border-color);">
          </div>
          <div>
            <span class="eyebrow">${prod.metal} · ${prod.purity}</span>
            <h2 class="font-serif" style="font-size: 26px; margin: 4px 0 10px 0;">${prod.name}</h2>
            <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px;">${prod.description}</p>
            
            <div style="background: #ffffff; border: 1px solid var(--border-color); padding: 14px; margin-bottom: 16px;">
              <div style="font-size: 11px; text-transform: uppercase; color: var(--text-light); margin-bottom: 4px;">Verified Hallmark Stamp:</div>
              <div style="font-size: 13px; color: var(--text-main); font-weight: 500;">${prod.hallmarkDetails}</div>
              <div style="font-size: 11px; color: var(--gold); margin-top: 6px;">Available for 10x jeweler loupe examination in showroom.</div>
            </div>

            <table style="width: 100%; font-size: 12px; margin-bottom: 20px; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid var(--border-color);">
                <td style="padding: 6px 0; color: var(--text-light);">Approx Weight:</td>
                <td style="padding: 6px 0; font-weight: 600; text-align: right;">${prod.weightApprox}</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--border-color);">
                <td style="padding: 6px 0; color: var(--text-light);">Dimensions:</td>
                <td style="padding: 6px 0; text-align: right;">${prod.dimensions || 'Standard'}</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--border-color);">
                <td style="padding: 6px 0; color: var(--text-light);">Surface Finish:</td>
                <td style="padding: 6px 0; text-align: right;">${prod.finish}</td>
              </tr>
            </table>

            <div style="display: flex; gap: 10px;">
              <button class="btn-primary" onclick="window.closeDetailModal(); window.openInquiryModal('${prod.id}');">
                Enquire About This Piece
              </button>
            </div>
          </div>
        </div>
      `;

      modal.classList.add('active');
    };

    window.closeDetailModal = function() {
      document.getElementById('detail-modal').classList.remove('active');
    };

    // Inquiry Modal
    window.openInquiryModal = function(productId) {
      const modal = document.getElementById('inquiry-modal');
      const prodSelect = document.getElementById('inquiry-product');
      const msgInput = document.getElementById('inquiry-message');
      
      if (prodSelect) {
        prodSelect.innerHTML = '<option value="">General Showroom Inquiry</option>' + 
          products.map(p => `<option value="${p.name} (${p.sku})" ${p.id === productId ? 'selected' : ''}>${p.name} (${p.metal})</option>`).join('');
      }

      if (productId) {
        const prod = products.find(p => p.id === productId);
        if (prod && msgInput) {
          msgInput.value = `Hello, I would like to inquire about the ${prod.name} (${prod.sku}). Could you please advise on showroom availability?`;
        }
      }

      document.getElementById('inquiry-form-container').style.display = 'block';
      document.getElementById('inquiry-success-container').style.display = 'none';
      modal.classList.add('active');
    };

    window.closeInquiryModal = function() {
      document.getElementById('inquiry-modal').classList.remove('active');
    };
  }

  function setupInquiryForm() {
    const form = document.getElementById('inquiry-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('inquiry-name').value;
      const contact = document.getElementById('inquiry-contact').value;
      const product = document.getElementById('inquiry-product').value;
      const message = document.getElementById('inquiry-message').value;

      const payload = {
        fullName: name,
        contactDetails: contact,
        product: product,
        message: message,
        date: new Date().toISOString()
      };

      try {
        // Post to Python backend if running
        const res = await fetch('/api/inquire', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        showInquirySuccess(data.inquiryId || 'INQ-' + Math.floor(100000 + Math.random() * 900000));
      } catch (err) {
        // Fallback to localStorage if running statically without Python server
        const inquiries = JSON.parse(localStorage.getItem('saved_inquiries') || '[]');
        const refId = 'INQ-' + Math.floor(100000 + Math.random() * 900000);
        payload.id = refId;
        inquiries.unshift(payload);
        localStorage.setItem('saved_inquiries', JSON.stringify(inquiries));
        showInquirySuccess(refId);
      }
    });
  }

  function showInquirySuccess(refId) {
    document.getElementById('inquiry-form-container').style.display = 'none';
    const successBox = document.getElementById('inquiry-success-container');
    successBox.style.display = 'block';
    document.getElementById('inquiry-ref-id').textContent = refId;
  }
});
