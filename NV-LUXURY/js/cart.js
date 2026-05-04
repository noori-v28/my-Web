// Cart JavaScript

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productId, name, price) {
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ id: productId, name, price: parseFloat(price), quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartDisplay();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartDisplay();
}

function updateCartDisplay() {
  const cartItems = document.getElementById('cart-items');
  const totalPrice = document.getElementById('total-price');
  if (!cartItems || !totalPrice) return;

  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const itemElement = document.createElement('div');
    itemElement.className = 'cart-item';
    itemElement.innerHTML = `
      <div>
        <h4>${item.name}</h4>
        <p>${formatCurrency(item.price)} x ${item.quantity}</p>
      </div>
      <button onclick="removeFromCart(${item.id})">Remove</button>
    `;
    cartItems.appendChild(itemElement);
    total += item.price * item.quantity;
  });

  if (totalPrice) {
    const parent = totalPrice.parentElement;
    if (parent) {
      parent.textContent = formatCurrency(total);
    } else {
      totalPrice.textContent = formatCurrency(total);
    }
  }
}

// Load cart on page load
document.addEventListener('DOMContentLoaded', updateCartDisplay);

// Add to cart buttons
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-to-cart-btn')) {
    const id = e.target.dataset.id;
    const name = e.target.dataset.name;
    const price = e.target.dataset.price;
    addToCart(id, name, price);
  }
});