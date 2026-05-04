// Payment JavaScript

const checkoutForm = document.getElementById('checkout-form');
const placeOrderBtn = document.getElementById('place-order');

if (checkoutForm) {
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Form validation
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const zip = document.getElementById('zip').value;
    const country = document.getElementById('country').value;

    if (!name || !email || !address || !city || !zip || !country) {
      alert('Please fill in all fields');
      return;
    }

    // Show payment details if card selected
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    if (paymentMethod === 'card') {
      document.getElementById('card-details').style.display = 'block';
    } else {
      document.getElementById('card-details').style.display = 'none';
    }
  });
}

if (placeOrderBtn) {
  placeOrderBtn.addEventListener('click', async () => {
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if (paymentMethod === 'card') {
      const cardNumber = document.getElementById('card-number').value;
      const expiry = document.getElementById('expiry').value;
      const cvv = document.getElementById('cvv').value;

      if (!cardNumber || !expiry || !cvv) {
        alert('Please fill in card details');
        return;
      }

      // Mock payment validation
      if (cardNumber.length < 16) {
        alert('Invalid card number');
        return;
      }
    }

    // Mock order placement
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const order = {
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      paymentMethod
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      });
      const data = await response.json();
      alert(`Order placed successfully! Order ID: ${data.orderId}`);
      localStorage.removeItem('cart');
      window.location.href = 'index.html';
    } catch (error) {
      console.error('Order error:', error);
      alert('Order failed');
    }
  });
}

// Load order summary
function loadOrderSummary() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const orderItems = document.getElementById('order-items');
  const orderTotal = document.getElementById('order-total');

  if (orderItems) {
    orderItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
      const itemElement = document.createElement('div');
      itemElement.innerHTML = `<p>${item.name} x ${item.quantity} - ${formatCurrency(item.price * item.quantity)}</p>`;
      orderItems.appendChild(itemElement);
      total += item.price * item.quantity;
    });

    if (orderTotal) {
      const parent = orderTotal.parentElement;
      if (parent) {
        parent.textContent = formatCurrency(total);
      } else {
        orderTotal.textContent = formatCurrency(total);
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', loadOrderSummary);