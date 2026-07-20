/**
 * BLACK INK TATTOO - CART & ORDER JS MODULE
 * LocalStorage cart management, totals calculation, order breakdown modal, and dynamic WhatsApp order link generator.
 */

document.addEventListener('DOMContentLoaded', () => {
  renderCartPage();
});

function renderCartPage() {
  const cartTableBody = document.getElementById('cart-table-body');
  const emptyCartState = document.getElementById('empty-cart-state');
  const cartContentArea = document.getElementById('cart-content-area');

  if (!cartTableBody) return;

  const cart = getCartStorage();

  if (cart.length === 0) {
    if (emptyCartState) emptyCartState.style.display = 'block';
    if (cartContentArea) cartContentArea.style.display = 'none';
    return;
  }

  if (emptyCartState) emptyCartState.style.display = 'none';
  if (cartContentArea) cartContentArea.style.display = 'grid';

  let subtotal = 0;

  cartTableBody.innerHTML = cart.map((item, index) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    return `
      <tr>
        <td>
          <div class="cart-item-info">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div>
              <div class="cart-item-title">${item.name}</div>
              <div class="cart-item-variant">Beden: ${item.selectedSize} | Renk: ${item.selectedColor}</div>
            </div>
          </div>
        </td>
        <td>${item.price} ${CONFIG.currency}</td>
        <td>
          <div class="qty-selector">
            <button class="qty-btn" onclick="updateCartQuantity(${index}, -1)">-</button>
            <span style="padding: 0 0.8rem; font-weight: 600;">${item.quantity}</span>
            <button class="qty-btn" onclick="updateCartQuantity(${index}, 1)">+</button>
          </div>
        </td>
        <td style="font-weight: 700; color: var(--accent-gold);">${itemTotal} ${CONFIG.currency}</td>
        <td>
          <button style="color: #ff5252; font-size: 1.1rem; cursor: pointer;" onclick="removeFromCart(${index})" title="Ürünü Sil">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');

  // Shipping Calculation
  const shippingFee = subtotal >= CONFIG.freeShippingThreshold ? 0 : CONFIG.shippingFee;
  const grandTotal = subtotal + shippingFee;

  const subtotalEl = document.getElementById('cart-subtotal');
  const shippingEl = document.getElementById('cart-shipping');
  const totalEl = document.getElementById('cart-total');

  if (subtotalEl) subtotalEl.textContent = `${subtotal} ${CONFIG.currency}`;
  if (shippingEl) shippingEl.textContent = shippingFee === 0 ? "ÜCRETSİZ" : `${shippingFee} ${CONFIG.currency}`;
  if (totalEl) totalEl.textContent = `${grandTotal} ${CONFIG.currency}`;
}

// Modify Quantity
function updateCartQuantity(index, change) {
  const cart = getCartStorage();
  if (cart[index]) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    saveCartStorage(cart);
    renderCartPage();
  }
}

// Remove Single Item
function removeFromCart(index) {
  const cart = getCartStorage();
  if (cart[index]) {
    const removedName = cart[index].name;
    cart.splice(index, 1);
    saveCartStorage(cart);
    renderCartPage();
    showToast(`"${removedName}" sepetten çıkarıldı.`);
  }
}

// Clear Entire Cart
function clearCart() {
  saveCartStorage([]);
  renderCartPage();
  showToast("Sepetiniz temizlendi.");
}

// Open Order Confirmation Modal & Generate WhatsApp URL
function openOrderModal() {
  const cart = getCartStorage();
  if (cart.length === 0) return;

  const modal = document.getElementById('order-modal');
  const orderSummaryList = document.getElementById('modal-order-summary');
  const whatsappBtn = document.getElementById('whatsapp-order-btn');

  if (!modal || !orderSummaryList) return;

  let subtotal = 0;
  let messageText = `*BLACK INK TATTOO - YENİ SİPARİŞ*\n\n`;
  messageText += `*Sipariş Detayları:*\n`;

  let htmlSummary = ``;

  cart.forEach((item, i) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    htmlSummary += `
      <div style="display: flex; justify-content: space-between; padding: 0.6rem 0; border-bottom: 1px solid var(--border-light); font-size: 0.88rem;">
        <div>
          <strong>${item.name}</strong><br>
          <span style="color: var(--text-muted); font-size: 0.78rem;">Beden: ${item.selectedSize} | Renk: ${item.selectedColor} | x${item.quantity}</span>
        </div>
        <div style="font-weight: 700; color: var(--accent-gold);">${itemTotal} ${CONFIG.currency}</div>
      </div>
    `;

    messageText += `${i + 1}. ${item.name}\n   • Beden: ${item.selectedSize}\n   • Renk: ${item.selectedColor}\n   • Adet: ${item.quantity}\n   • Tutar: ${itemTotal} TL\n\n`;
  });

  const shippingFee = subtotal >= CONFIG.freeShippingThreshold ? 0 : CONFIG.shippingFee;
  const grandTotal = subtotal + shippingFee;

  messageText += `*Ara Toplam:* ${subtotal} TL\n`;
  messageText += `*Kargo:* ${shippingFee === 0 ? "Ücretsiz" : shippingFee + " TL"}\n`;
  messageText += `*GENEL TOPLAM:* ${grandTotal} TL\n\n`;
  messageText += `Siparişimi onaylamak ve teslimat bilgilerimi iletmek istiyorum.`;

  orderSummaryList.innerHTML = htmlSummary;

  const modalGrandTotal = document.getElementById('modal-grand-total');
  if (modalGrandTotal) modalGrandTotal.textContent = `${grandTotal} ${CONFIG.currency}`;

  // Encode WhatsApp Link
  const encodedMessage = encodeURIComponent(messageText);
  const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;

  if (whatsappBtn) {
    whatsappBtn.href = whatsappUrl;
  }

  modal.classList.add('active');
}

// Close Order Modal
function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  if (modal) modal.classList.remove('active');
}
