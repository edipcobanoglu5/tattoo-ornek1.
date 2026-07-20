/**
 * BLACK INK TATTOO - GALLERY JS MODULE
 * Category filtering and Lightbox modal with keyboard (ESC, Left, Right) navigation.
 */

let currentFilteredTattoos = [...TATTOOS];
let currentTattooIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  const galleryContainer = document.getElementById('gallery-grid');
  if (galleryContainer) {
    renderGallery(TATTOOS);
    initFilterButtons();
    initLightboxKeyboardControls();
  }
});

// Render Tattoos into Grid
function renderGallery(items) {
  const container = document.getElementById('gallery-grid');
  if (!container) return;

  currentFilteredTattoos = items;

  if (items.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
        Bu kategoride henüz çalışma bulunmamaktadır.
      </div>
    `;
    return;
  }

  container.innerHTML = items.map((item, index) => `
    <div class="gallery-card" onclick="openLightbox(${index})">
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="gallery-card-overlay">
        <span class="gallery-tag">${item.styleName}</span>
        <h3 class="gallery-card-title">${item.title}</h3>
        <p class="gallery-card-desc">${item.description}</p>
        <span class="gallery-view-btn">
          Detayları Gör <i class="fa-solid fa-arrow-right"></i>
        </span>
      </div>
    </div>
  `).join('');
}

// Category Filter Listener
function initFilterButtons() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      if (category === 'all') {
        renderGallery(TATTOOS);
      } else {
        const filtered = TATTOOS.filter(t => t.style === category);
        renderGallery(filtered);
      }
    });
  });
}

// Open Lightbox Modal
function openLightbox(index) {
  currentTattooIndex = index;
  const tattoo = currentFilteredTattoos[index];
  if (!tattoo) return;

  const lightbox = document.getElementById('lightbox-modal');
  if (!lightbox) return;

  updateLightboxContent(tattoo);
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden'; // Lock scrolling
}

// Close Lightbox Modal
function closeLightbox() {
  const lightbox = document.getElementById('lightbox-modal');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Unlock scrolling
  }
}

// Update Lightbox HTML Data
function updateLightboxContent(tattoo) {
  const img = document.getElementById('lightbox-img');
  const tag = document.getElementById('lightbox-tag');
  const title = document.getElementById('lightbox-title');
  const desc = document.getElementById('lightbox-desc');
  const artist = document.getElementById('lightbox-artist');
  const placement = document.getElementById('lightbox-placement');
  const time = document.getElementById('lightbox-time');

  if (img) img.src = tattoo.image;
  if (tag) tag.textContent = tattoo.styleName;
  if (title) title.textContent = tattoo.title;
  if (desc) desc.textContent = tattoo.description;
  if (artist) artist.textContent = tattoo.artist;
  if (placement) placement.textContent = tattoo.placement;
  if (time) time.textContent = tattoo.timeTaken;
}

// Previous & Next Navigation
function nextLightboxItem() {
  if (currentFilteredTattoos.length === 0) return;
  currentTattooIndex = (currentTattooIndex + 1) % currentFilteredTattoos.length;
  updateLightboxContent(currentFilteredTattoos[currentTattooIndex]);
}

function prevLightboxItem() {
  if (currentFilteredTattoos.length === 0) return;
  currentTattooIndex = (currentTattooIndex - 1 + currentFilteredTattoos.length) % currentFilteredTattoos.length;
  updateLightboxContent(currentFilteredTattoos[currentTattooIndex]);
}

// Key Controls (ESC, Left, Right)
function initLightboxKeyboardControls() {
  document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox-modal');
    if (!lightbox || !lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      nextLightboxItem();
    } else if (e.key === 'ArrowLeft') {
      prevLightboxItem();
    }
  });
}
