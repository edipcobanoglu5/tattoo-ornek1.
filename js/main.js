/**
 * BLACK INK TATTOO - MAIN JS MODULE
 * Shared header scroll effects, mobile hamburger menu, cart badge update, and toast helpers.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  updateCartBadge();
  highlightActiveNavLink();
});

// Scroll Listener for Navbar Class Toggle
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const checkScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Check initially
}

// Mobile Hamburger Menu Toggle
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = toggleBtn.querySelector('i');
    if (icon) {
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    }
  });

  // Close mobile menu on clicking any link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });
  });
}

// Active Nav Link Highlighter based on page filename
function highlightActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.nav-link');

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Get Cart Items from LocalStorage
function getCartStorage() {
  try {
    const data = localStorage.getItem('black_ink_cart');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Cart storage parse error", e);
    return [];
  }
}

// Save Cart Items to LocalStorage
function saveCartStorage(cartArray) {
  try {
    localStorage.setItem('black_ink_cart', JSON.stringify(cartArray));
    updateCartBadge();
  } catch (e) {
    console.error("Cart storage save error", e);
  }
}

// Update Cart Badge Counter in Navbar
function updateCartBadge() {
  const cartBadges = document.querySelectorAll('.cart-badge');
  const cart = getCartStorage();
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  cartBadges.forEach(badge => {
    badge.textContent = totalItems;
    if (totalItems === 0) {
      badge.style.display = 'none';
    } else {
      badge.style.display = 'flex';
    }
  });
}

// Helper Toast Notification
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}" style="color: var(--accent-gold);"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
