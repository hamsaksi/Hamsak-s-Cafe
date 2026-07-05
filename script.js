// --- STATE MANAGEMENT ---
let cartCount = 0;

// --- DOM ELEMENTS ---
const cartBadge = document.getElementById('cart-count');
const menuCards = document.querySelectorAll('.card');

// --- FUNCTIONS ---

/**
 * Increments the cart count and updates the display.
 */
function addCart() {
  cartCount++;
  if (cartBadge) {
    cartBadge.textContent = cartCount;
  }
}

/**
 * Filters menu cards by class category.
 * @param {string} category - The category to display ('all' or specific class).
 */
function filterMenu(category) {
  menuCards.forEach(card => {
    const isAll = category === 'all';
    const hasCategory = card.classList.contains(category);
    
    card.style.display = (isAll || hasCategory) ? 'block' : 'none';
  });
}
