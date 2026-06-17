
import { cart, removeFromCart } from './cart.js';
import { products } from './products.js';

console.log('cart-page.js loaded');

const cartContainer = document.querySelector('.js-cart-items');
const subtotalEl = document.querySelector('.js-subtotal');

function renderCart() {
  if (!cartContainer) {
    console.warn('Cart container (.js-cart-items) not found in DOM');
    return;
  }

  if (!cart || cart.length === 0) {
    cartContainer.innerHTML = `
      <p class="empty-cart">Your Amazon cart is empty.</p>
    `;
    if (subtotalEl) {
      subtotalEl.innerText = 'Subtotal (0 items): ₹0';
    }
    return;
  }

  let cartHTML = '';
  let totalPrice = 0;
  let totalItems = 0;

  // Render each cart item
  cart.forEach((cartItem) => {
    const product = products.find(p => p.id === cartItem.productId);
    
    if (product) {
      const itemTotal = product.price * cartItem.quantity;
      totalPrice += itemTotal;
      totalItems += cartItem.quantity;

      cartHTML += `
        <div class="cart-item">
          <div class="cart-item-image">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="cart-item-details">
            <h3>${product.name}</h3>
            <p class="cart-item-price">₹${product.price.toLocaleString('en-IN')}</p>
            <div class="cart-item-quantity">
              <p>Quantity: <strong>${cartItem.quantity}</strong></p>
            </div>
            <p class="cart-item-total">Total: ₹${itemTotal.toLocaleString('en-IN')}</p>
            <button class="remove-btn" data-product-id="${product.id}">Remove from Cart</button>
          </div>
        </div>
      `;
    }
  });

  cartContainer.innerHTML = cartHTML;
  
  // Add event listeners to remove buttons
  document.querySelectorAll('.remove-btn').forEach((button) => {
    button.addEventListener('click', (e) => {
      const productId = e.target.dataset.productId;
      removeFromCart(productId);
      renderCart(); // Re-render cart after removal
    });
  });
  
  if (subtotalEl) {
    subtotalEl.innerText = `Subtotal (${totalItems} items): ₹${totalPrice.toLocaleString('en-IN')}`;
  }
}

// Render cart on page load
renderCart();