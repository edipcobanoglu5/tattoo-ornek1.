/**
 * BLACK INK TATTOO - PRODUCT DETAIL JS MODULE
 * Parses URL query param (?id=X), populates full product info, thumbnail switcher, variant selector, and cart addition.
 */

let selectedProduct = null;
let currentSize = null;
let currentColor = null;
let currentQuantity = 1;

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id')) || 1;

  selectedProduct = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
  if (selectedProduct) {
    initProductDetail(selectedProduct);
  }
});

function initProductDetail(product) {
  // Title & Headings
  const titleEl = document.getElementById('product-detail-title');
  const catEl = document.getElementById('product-detail-cat');
  const priceEl = document.getElementById('product-detail-price');
  const oldPriceEl = document.getElementById('product-detail-oldprice');
  const descEl = document.getElementById('product-detail-desc');
  const mainImg = document.getElementById('product-main-img');
  const thumbsContainer = document.getElementById('product-thumbs');

  if (titleEl) titleEl.textContent = product.name;
  if (catEl) catEl.textContent = product.categoryName;
  if (priceEl) priceEl.textContent = `${product.price} ${CONFIG.currency}`;
  if (oldPriceEl) {
    if (product.oldPrice) {
      oldPriceEl.textContent = `${product.oldPrice} ${CONFIG.currency}`;
      oldPriceEl.style.display = 'inline';
    } else {
      oldPriceEl.style.display = 'none';
    }
  }
  if (descEl) descEl.textContent = product.description;

  // Image & Thumbnails
  if (mainImg) mainImg.src = product.image;
  if (thumbsContainer && product.gallery) {
    thumbsContainer.innerHTML = product.gallery.map((imgUrl, i) => `
      <div class="thumb-item ${i === 0 ? 'active' : ''}" onclick="switchMainImage('${imgUrl}', this)">
        <img src="${imgUrl}" alt="${product.name}">
      </div>
    `).join('');
  }

  // Size Options
  currentSize = product.sizes ? product.sizes[0] : 'Standart';
  const sizeContainer = document.getElementById('size-options');
  if (sizeContainer && product.sizes) {
    sizeContainer.innerHTML = product.sizes.map((sz, index) => `
      <button class="size-btn ${index === 0 ? 'active' : ''}" onclick="selectSize('${sz}', this)">${sz}</button>
    `).join('');
  }

  // Color Options
  currentColor = product.colors ? product.colors[0].name : 'Siyah';
  const colorContainer = document.getElementById('color-options');
  if (colorContainer && product.colors) {
    colorContainer.innerHTML = product.colors.map((c, index) => `
      <button class="size-btn ${index === 0 ? 'active' : ''}" onclick="selectColor('${c.name}', this)">
        <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background-color:${c.code}; margin-right:5px;"></span>
        ${c.name}
      </button>
    `).join('');
  }

  // Quantity Handlers
  const qtyInput = document.getElementById('qty-input');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');

  if (qtyMinus) {
    qtyMinus.addEventListener('click', () => {
      if (currentQuantity > 1) {
        currentQuantity--;
        if (qtyInput) qtyInput.value = currentQuantity;
      }
    });
  }

  if (qtyPlus) {
    qtyPlus.addEventListener('click', () => {
      currentQuantity++;
      if (qtyInput) qtyInput.value = currentQuantity;
    });
  }

  // Add to Cart Button
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      addToCartDetail();
    });
  }
}

// Switch Main Display Image
function switchMainImage(url, element) {
  const mainImg = document.getElementById('product-main-img');
  if (mainImg) mainImg.src = url;

  document.querySelectorAll('.thumb-item').forEach(el => el.classList.remove('active'));
  if (element) element.classList.add('active');
}

// Select Size
function selectSize(size, element) {
  currentSize = size;
  document.querySelectorAll('#size-options .size-btn').forEach(el => el.classList.remove('active'));
  if (element) element.classList.add('active');
}

// Select Color
function selectColor(color, element) {
  currentColor = color;
  document.querySelectorAll('#color-options .size-btn').forEach(el => el.classList.remove('active'));
  if (element) element.classList.add('active');
}

// Add configured product to localStorage cart
function addToCartDetail() {
  if (!selectedProduct) return;

  const cart = getCartStorage();
  const existingIndex = cart.findIndex(item => 
    item.id === selectedProduct.id && item.selectedSize === currentSize && item.selectedColor === currentColor
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += currentQuantity;
  } else {
    cart.push({
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      image: selectedProduct.image,
      selectedSize: currentSize,
      selectedColor: currentColor,
      quantity: currentQuantity
    });
  }

  saveCartStorage(cart);
  showToast(`"${selectedProduct.name}" (${currentSize}, ${currentColor}) x${currentQuantity} sepete eklendi.`);
}
