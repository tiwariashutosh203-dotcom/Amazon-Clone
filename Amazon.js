import { cart, addToCart } from './cart.js';
import { products } from './products.js';
import { getCurrentUser, logoutUser, isUserLoggedIn } from './users.js';

const productGrid = document.querySelector('.js-product-grid');
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const subnavLinks = document.querySelectorAll('.subnav-link');

let currentFilter = 'all';
let currentSearch = '';

function renderProducts(productList) {
  if (!productGrid) return;

  if (productList.length === 0) {
    productGrid.innerHTML = '<div class="no-results">Item not found.</div>';
    return;
  }

  productGrid.innerHTML = productList
    .map((product) => `
      <div class="product-box">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">₹${product.price}</p>
        <p>⭐⭐⭐⭐☆ ${product.rating.stars} (${product.rating.count})</p>
        <button class="Add-to-cart js-add-to-cart" data-product-id="${product.id}">Add to Cart</button>
      </div>
    `)
    .join('');

  attachAddToCartHandlers();
}

function attachAddToCartHandlers() {
  document.querySelectorAll('.js-add-to-cart').forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      addToCart(productId);
      updateCartQuantity();
    });
  });
}

function getFilterPredicate(filterKey) {
  switch (filterKey) {
    case 'deals':
      return (product) => product.price <= 1000;
    case 'registry':
      return (product) => ['groceries', 'stationery', 'fashion'].includes(product.category);
    case 'giftcards':
      return (product) => ['fashion', 'stationery'].includes(product.category);
    case 'sell':
      return (product) => product.category === 'electronics';
    default:
      return () => true;
  }
}

function filterProducts() {
  const searchTerm = currentSearch.trim().toLowerCase();
  const predicate = getFilterPredicate(currentFilter);

  return products.filter((product) => {
    const matchesFilter = predicate(product);
    const matchesSearch =
      searchTerm === '' ||
      product.name.toLowerCase().includes(searchTerm) ||
      (product.category && product.category.toLowerCase().includes(searchTerm));

    return matchesFilter && matchesSearch;
  });
}

function updateActiveSubnav() {
  subnavLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.filter === currentFilter);
  });
}

function applySearchAndFilter() {
  currentSearch = searchInput?.value || currentSearch;
  renderProducts(filterProducts());
  updateActiveSubnav();
}

function updateCartQuantity() {
  let cartQuantity = 0;
  cart.forEach((item) => {
    cartQuantity += item.quantity;
  });

  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) {
    cartCountEl.textContent = cartQuantity;
  }
}

function updateUserNavbar() {
  const signInLink = document.getElementById('sign-in-link');
  const userAccountDiv = document.getElementById('user-account');
  const currentUser = getCurrentUser();

  if (currentUser && isUserLoggedIn()) {
    if (signInLink) signInLink.style.display = 'none';
    if (userAccountDiv) {
      userAccountDiv.style.display = 'flex';
      document.getElementById('user-name').textContent = currentUser.fullName.split(' ')[0];
    }
  } else {
    if (signInLink) signInLink.style.display = 'block';
    if (userAccountDiv) userAccountDiv.style.display = 'none';
  }
}

function init() {
  updateCartQuantity();
  updateUserNavbar();
  applySearchAndFilter();

  searchButton?.addEventListener('click', (event) => {
    event.preventDefault();
    currentSearch = searchInput?.value || '';
    applySearchAndFilter();
  });

  searchInput?.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
      currentSearch = searchInput.value;
      applySearchAndFilter();
    }
  });

  subnavLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const filter = link.dataset.filter;
      if (filter) {
        currentFilter = filter;
        applySearchAndFilter();
      }
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

const logoutBtn = document.getElementById('logout-btn');
logoutBtn?.addEventListener('click', () => {
  logoutUser();
  window.location.href = 'Amazon.html';
});
