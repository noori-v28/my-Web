// Main JavaScript for NV Luxury

// Luxury Mode Toggle
const luxuryModeBtn = document.getElementById('luxury-mode-toggle');
if (luxuryModeBtn) {
  luxuryModeBtn.addEventListener('click', () => {
    document.body.classList.toggle('luxury-mode');
    localStorage.setItem('luxuryMode', document.body.classList.contains('luxury-mode'));
  });
}

// Load Luxury Mode from localStorage
if (localStorage.getItem('luxuryMode') === 'true') {
  document.body.classList.add('luxury-mode');
}

function getCurrencySettings() {
  const language = navigator.language || 'en-US';
  const region = (language.split('-')[1] || '').toUpperCase();
  const isIndia = region === 'IN';
  return isIndia
    ? { locale: 'en-IN', currency: 'INR' }
    : { locale: language, currency: 'USD' };
}

function formatCurrency(value) {
  const settings = getCurrencySettings();
  return new Intl.NumberFormat(settings.locale, {
    style: 'currency',
    currency: settings.currency,
    maximumFractionDigits: 2
  }).format(value);
}

function formatStaticCurrencyElements() {
  const selectors = [
    '#product-price',
    '.original-price',
    '.sale-price',
    '#subtotal',
    '#luxury-fee',
    '#total-price',
    '#order-subtotal',
    '#concierge-fee',
    '#order-total',
    '.product-price span'
  ];

  selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      const value = Number(el.textContent.replace(/[^0-9.]/g, ''));
      if (!Number.isNaN(value)) {
        el.textContent = formatCurrency(value);
      }
    });
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return /\$\s*[0-9]/.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }

  nodes.forEach(node => {
    node.nodeValue = node.nodeValue.replace(/\$\s*([0-9][0-9,]*(?:\.[0-9]+)?)/g, (_, number) => {
      const value = Number(number.replace(/,/g, ''));
      return Number.isNaN(value) ? _ : formatCurrency(value);
    });
  });
}

window.formatCurrency = formatCurrency;

// Search Functionality
const searchIcon = document.getElementById('search-icon');
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const aiModeToggle = document.getElementById('ai-mode-toggle');

const searchSuggestions = ['designer bag', 'gold watch', 'silk scarf', 'limited edition jewelry', 'personal styling', 'exclusive accessories'];
const suggestionsContainer = document.getElementById('search-suggestions');
let aiModeEnabled = true;

if (localStorage.getItem('aiMode') === 'false') {
  aiModeEnabled = false;
}

function updateAiModeUI() {
  if (!aiModeToggle || !searchInput) return;
  if (aiModeEnabled) {
    aiModeToggle.classList.add('active');
    aiModeToggle.textContent = 'AI Mode ON';
    searchInput.placeholder = 'Ask AI for luxury style...';
  } else {
    aiModeToggle.classList.remove('active');
    aiModeToggle.textContent = 'AI Mode OFF';
    searchInput.placeholder = 'Search luxury items...';
    hideSuggestions();
  }
}

function performSearch(query) {
  const trimmed = query && query.trim();
  if (!trimmed) {
    alert('Type a search prompt like "designer bag" or "luxury watch"');
    return;
  }
  window.location.href = `shop.html?search=${encodeURIComponent(trimmed)}&ai=${aiModeEnabled ? '1' : '0'}`;
}

function showSuggestions(filter = '') {
  if (!suggestionsContainer || !aiModeEnabled) return hideSuggestions();
  const value = filter.toLowerCase().trim();
  const matches = searchSuggestions.filter(item => item.toLowerCase().includes(value));
  suggestionsContainer.innerHTML = '';

  if (!value || matches.length === 0) {
    suggestionsContainer.classList.add('hidden');
    return;
  }

  matches.forEach(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item;
    button.addEventListener('click', () => {
      if (searchInput) searchInput.value = item;
      performSearch(item);
    });
    suggestionsContainer.appendChild(button);
  });
  suggestionsContainer.classList.remove('hidden');
}

function hideSuggestions() {
  if (suggestionsContainer) {
    suggestionsContainer.classList.add('hidden');
  }
}

if (aiModeToggle) {
  aiModeToggle.addEventListener('click', () => {
    aiModeEnabled = !aiModeEnabled;
    localStorage.setItem('aiMode', aiModeEnabled.toString());
    updateAiModeUI();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateAiModeUI();
  formatStaticCurrencyElements();
});

if (searchIcon) {
  searchIcon.addEventListener('click', () => {
    const query = prompt('Search for products:');
    if (query) {
      performSearch(query);
    }
  });
}

if (searchButton) {
  searchButton.addEventListener('click', () => {
    performSearch(searchInput.value);
  });
}

if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    showSuggestions(event.target.value);
  });

  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      hideSuggestions();
      performSearch(searchInput.value);
    }
  });

  searchInput.addEventListener('blur', () => {
    setTimeout(hideSuggestions, 150);
  });
}

// Wishlist Functionality
let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
const wishlistIcon = document.getElementById('wishlist-icon');
let wishlistCount = document.getElementById('wishlist-count');
let wishlistModal = document.getElementById('wishlist-modal');
let wishlistBackdrop = document.getElementById('wishlist-backdrop');
let wishlistClose = document.getElementById('wishlist-close');

function createWishlistModal() {
  if (document.getElementById('wishlist-modal')) return;

  const modal = document.createElement('div');
  modal.className = 'wishlist-modal hidden';
  modal.id = 'wishlist-modal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="wishlist-backdrop" id="wishlist-backdrop"></div>
    <div class="wishlist-panel">
      <button class="wishlist-close" id="wishlist-close" aria-label="Close wishlist">×</button>
      <div class="wishlist-modal-header">
        <h2>Wishlist</h2>
        <p>Saved luxury pieces for later.</p>
      </div>
      <div id="wishlist-items" class="wishlist-items">
        <p class="wishlist-empty">Your wishlist is empty. Add items while browsing the collection.</p>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  wishlistModal = modal;
  wishlistBackdrop = document.getElementById('wishlist-backdrop');
  wishlistClose = document.getElementById('wishlist-close');
}

function ensureWishlistCount() {
  if (wishlistIcon && !wishlistCount) {
    wishlistCount = document.createElement('span');
    wishlistCount.className = 'wishlist-count hidden';
    wishlistCount.id = 'wishlist-count';
    wishlistIcon.appendChild(wishlistCount);
  }
}

function saveWishlist() {
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  updateWishlistUI();
}

function openWishlist() {
  if (!wishlistModal) createWishlistModal();
  if (!wishlistModal) return;
  wishlistModal.classList.remove('hidden');
  wishlistModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeWishlist() {
  if (!wishlistModal) return;
  wishlistModal.classList.add('hidden');
  wishlistModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function updateWishlistCount() {
  ensureWishlistCount();
  if (!wishlistCount) return;
  wishlistCount.textContent = wishlist.length;
  wishlistCount.classList.toggle('hidden', wishlist.length === 0);
}

function updateWishlistUI() {
  if (!wishlistModal) createWishlistModal();
  const wishlistItems = document.getElementById('wishlist-items');
  if (!wishlistItems) return;
  wishlistItems.innerHTML = '';

  if (!wishlist.length) {
    wishlistItems.innerHTML = '<p class="wishlist-empty">Your wishlist is empty. Add items while browsing the collection.</p>';
    return;
  }

  wishlist.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.className = 'wishlist-card';
    itemCard.innerHTML = `
      <div class="wishlist-card-details">
        <h3>${item.name}</h3>
        <p>${item.description || 'Premium luxury item'}</p>
      </div>
      <div class="wishlist-card-actions">
        <span>${formatCurrency(item.price)}</span>
        <button type="button" class="btn-secondary remove-from-wishlist" data-id="${item.id}">Remove</button>
      </div>
    `;
    wishlistItems.appendChild(itemCard);
  });

  wishlistItems.querySelectorAll('.remove-from-wishlist').forEach(button => {
    button.addEventListener('click', () => {
      const itemId = Number(button.dataset.id);
      wishlist = wishlist.filter(product => product.id !== itemId);
      saveWishlist();
    });
  });
}

function getProductDataFromButton(button) {
  if (!button) return null;
  if (button.dataset.name) {
    return {
      id: Number(button.dataset.id) || Date.now(),
      name: button.dataset.name,
      price: Number(button.dataset.price) || 0,
      description: button.dataset.description || button.dataset.name
    };
  }

  const card = button.closest('.product-card');
  if (card) {
    const name = card.querySelector('h3')?.textContent?.trim() || 'Luxury Item';
    const priceText = card.querySelector('.sale-price, .product-price, .product-price span')?.textContent || card.querySelector('p')?.textContent || '$0';
    const price = Number(priceText.replace(/[^0-9.]/g, '')) || 0;
    const description = card.querySelector('.product-desc, .product-card-description')?.textContent?.trim() || 'Premium luxury item';
    return { id: Number(card.dataset.id) || Date.now(), name, price, description };
  }

  const productName = document.getElementById('product-name')?.textContent?.trim();
  if (productName) {
    const priceText = document.getElementById('product-price')?.textContent || '$0';
    const price = Number(priceText.replace(/[^0-9.]/g, '')) || 0;
    const description = document.getElementById('product-description')?.textContent?.trim() || 'Premium luxury item';
    return { id: Number(button.dataset.id) || Date.now(), name: productName, price, description };
  }

  return null;
}

function addToWishlist(product) {
  if (!product || !product.name) return;
  if (wishlist.some(item => item.name === product.name)) {
    alert(`${product.name} is already in your wishlist.`);
    return;
  }
  wishlist.push(product);
  saveWishlist();
  openWishlist();
}

function wireWishlistButtons() {
  const buttons = Array.from(document.querySelectorAll('.add-to-wishlist-btn, #add-to-wishlist, .product-card .btn-primary.btn-luxury'));
  buttons.forEach(button => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const product = getProductDataFromButton(button);
      addToWishlist(product);
    });
  });
}

function attachWishlistEvents() {
  if (wishlistIcon) {
    wishlistIcon.addEventListener('click', (event) => {
      event.preventDefault();
      openWishlist();
    });
  }

  if (wishlistBackdrop) {
    wishlistBackdrop.addEventListener('click', closeWishlist);
  }

  if (wishlistClose) {
    wishlistClose.addEventListener('click', closeWishlist);
  }
}

function initializeWishlist() {
  ensureWishlistCount();
  createWishlistModal();
  wishlistBackdrop = document.getElementById('wishlist-backdrop');
  wishlistClose = document.getElementById('wishlist-close');
  attachWishlistEvents();
  updateWishlistCount();
  updateWishlistUI();
  wireWishlistButtons();
}

initializeWishlist();

// AI Style Recommender (Mock)
function recommendProducts() {
  const options = ['Opulent Watch', 'Designer Bag', 'Silk Scarf', 'Gold Necklace', 'Limited Edition Perfume', 'Statement Ring'];
  return [options[Math.floor(Math.random() * options.length)], options[Math.floor(Math.random() * options.length)]];
}

function showRecommendations() {
  const recommendations = recommendProducts();
  alert(`Recommended for you: ${recommendations.join(', ')}`);
}

// Mystery Box Shopping
function buyMysteryBox() {
  const randomProduct = ['Luxury Watch', 'Designer Bag', 'Silk Scarf', 'Gold Necklace'][Math.floor(Math.random() * ['Luxury Watch', 'Designer Bag', 'Silk Scarf', 'Gold Necklace'].length)];
  alert(`Congratulations! You got a ${randomProduct} in your Mystery Box!`);
}

// Smooth Animations
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.product-card, .category-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(card);
});

