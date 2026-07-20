/**
 * BLACK INK TATTOO - SHOP JS MODULE
 * Merchandise store grid rendering, category filters, quick cart action.
 */

document.addEventListener('DOMContentLoaded', () => {
  const shopContainer = document.getElementById('shop-grid');
  if (shopContainer) {
    renderShopProducts(PRODUCTS);
    initShopFilters();
  }
});

// Render Product Cards
function renderShopProducts(items) {
  const container = document.getElementById('shop-grid');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
        Bu kategoride ürün bulunamadı.
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(product => `
    <div class="product-card">
      <div class="product-thumb">
        ${product.discount ? `<span class="product-badge">${product.discount}</span>` : ''}
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
      </div>
      <div class="product-info">
        <span class="product-cat">${product.categoryName}</span>
        <h3 class="product-title">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="product-price-row">
          <span class="current-price">${product.price} ${CONFIG.currency}</span>
          ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ${CONFIG.currency}</span>` : ''}
        </div>
        <div class="product-actions">
          <a href="product.html?id=${product.id}" class="btn btn-outline" style="padding: 0.6rem 1rem; font-size: 0.75rem;">
            İncele
          </a>
          <button class="btn btn-primary" style="padding: 0.6rem 1rem;" onclick="quickAddToCart(${product.id})">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Shop Category Filtering
function initShopFilters() {
  const filterBtns = document.querySelectorAll('.shop-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-cat');
      if (cat === 'all') {
        renderShopProducts(PRODUCTS);
      } else {
        const filtered = PRODUCTS.filter(p => p.category === cat);
        renderShopProducts(filtered);
      }
    });
  });
}

// Quick Add to Cart with Default Options
function quickAddToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const cart = getCartStorage();
  const defaultSize = product.sizes ? product.sizes[0] : 'Standart';
  const defaultColor = product.colors ? product.colors[0].name : 'Siyah';

  const existingIndex = cart.findIndex(item => 
    item.id === product.id && item.selectedSize === defaultSize && item.selectedColor === defaultColor
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      selectedSize: defaultSize,
      selectedColor: defaultColor,
      quantity: 1
    });
  }

  saveCartStorage(cart);
  showToast(`"${product.name}" sepete eklendi.`);
}
