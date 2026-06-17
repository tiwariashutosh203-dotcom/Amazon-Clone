import { cart } from './cart.js';
import { products } from './products.js';

console.log('checkout.js loaded');

const orderSummaryContainer = document.querySelector('.js-order-summary');
const subtotalEl = document.querySelector('.js-subtotal');
const totalEl = document.querySelector('.js-total');
const checkoutForm = document.getElementById('checkout-form');
const successMessage = document.getElementById('success-message');

// Function to render order summary
function renderOrderSummary() {
  if (!orderSummaryContainer) {
    console.warn('Order summary container not found');
    return;
  }

  if (!cart || cart.length === 0) {
    orderSummaryContainer.innerHTML = `
      <p style="color: #999;">Your cart is empty. <a href="cart.html">Go back to cart</a></p>
    `;
    if (subtotalEl) subtotalEl.innerText = '₹0';
    if (totalEl) totalEl.innerText = '₹0';
    return;
  }

  let summaryHTML = '';
  let totalPrice = 0;

  // Render each item
  cart.forEach((cartItem) => {
    const product = products.find(p => p.id === cartItem.productId);
    
    if (product) {
      const itemTotal = product.price * cartItem.quantity;
      totalPrice += itemTotal;

      summaryHTML += `
        <div class="summary-item">
          <div class="summary-item-image">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="summary-item-info">
            <h4>${product.name}</h4>
            <p>Quantity: <strong>${cartItem.quantity}</strong></p>
            <p class="summary-item-price">₹${product.price.toLocaleString('en-IN')} × ${cartItem.quantity}</p>
            <p style="font-weight: bold; color: #111;">₹${itemTotal.toLocaleString('en-IN')}</p>
          </div>
        </div>
      `;
    }
  });

  orderSummaryContainer.innerHTML = summaryHTML;
  
  if (subtotalEl) subtotalEl.innerText = `₹${totalPrice.toLocaleString('en-IN')}`;
  if (totalEl) totalEl.innerText = `₹${totalPrice.toLocaleString('en-IN')}`;
}

// Handle form submission
if (checkoutForm) {
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Calculate total price from cart items
    let totalPrice = 0;
    cart.forEach((cartItem) => {
      const product = products.find(p => p.id === cartItem.productId);
      if (product) {
        totalPrice += product.price * cartItem.quantity;
      }
    });

    // Get form data
    const formData = {
      id: 'ORD-' + Date.now(),
      fullname: document.getElementById('fullname').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      address: document.getElementById('address').value,
      city: document.getElementById('city').value,
      state: document.getElementById('state').value,
      pincode: document.getElementById('pincode').value,
      country: document.getElementById('country').value,
      orderDate: new Date().toISOString(),
      items: cart,
      totalAmount: `₹${totalPrice.toLocaleString('en-IN')}`,
      totalPrice: totalPrice,
      status: 'Processing',
      expectedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
    };

    // Save order to localStorage (mock database)
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(formData);
    localStorage.setItem('orders', JSON.stringify(orders));

    console.log('Order placed:', formData);

    // Clear cart
    cart.length = 0;
    localStorage.setItem('cart', JSON.stringify(cart));

    // Show success message
    if (successMessage) {
      successMessage.classList.add('show');
      checkoutForm.style.display = 'none';
    }

    // Redirect after 3 seconds
    setTimeout(() => {
      window.location.href = 'Amazon.html';
    }, 3000);
  });
}

// Render order summary on page load
renderOrderSummary();
