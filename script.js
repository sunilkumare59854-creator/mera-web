// Cart state
let cartCount = 0;
const cartCountEl = document.getElementById('cartCount');
const cartBtn = document.getElementById('cartBtn');
const toastEl = document.getElementById('toast');
const searchInput = document.getElementById('searchInput');
const productGrid = document.getElementById('productGrid');
const productCards = Array.from(document.querySelectorAll('.card[data-name]'));
const productMeta = document.getElementById('productMeta');
const emptyState = document.getElementById('emptyState');
const offerBar = document.getElementById('offerBar');

let toastTimer = null;

// Update cart count in header with a small bump animation
function updateCartCount() {
    cartCountEl.textContent = String(cartCount);
    cartCountEl.classList.remove('bump');
    // Force reflow so the animation can replay on repeated clicks
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add('bump');
}

// Show a toast message
function showToast(message) {
    toastEl.innerHTML = message;
    toastEl.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.remove('show');
    }, 2200);
}

// Add product to cart
function addToCart(productName, button) {
    cartCount += 1;
    updateCartCount();
    showToast('<strong>' + productName + '</strong> cart mein add ho gaya! Total items: ' + cartCount);

    // Button feedback
    if (button) {
        button.classList.add('added');
        const label = button.querySelector('span');
        const originalText = label ? label.textContent : button.textContent;
        if (label) {
            label.textContent = 'Added!';
        } else {
            button.textContent = 'Added!';
        }

        setTimeout(() => {
            button.classList.remove('added');
            if (label) {
                label.textContent = originalText;
            } else {
                button.textContent = originalText;
            }
        }, 900);
    }
}

// Wire up add-to-cart buttons
document.querySelectorAll('.add-btn').forEach((button) => {
    button.addEventListener('click', () => {
        const productName = button.dataset.product || 'Product';
        addToCart(productName, button);
    });
});

// Cart button click
cartBtn.addEventListener('click', () => {
    if (cartCount === 0) {
        showToast('Aapka cart abhi khali hai. Koi product add karein!');
    } else {
        showToast('Aapke cart mein <strong>' + cartCount + '</strong> item(s) hain.');
    }
});

// Search/filter products by name
function filterProducts() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    productCards.forEach((card) => {
        const name = (card.dataset.name || '').toLowerCase();
        const match = name.includes(query);
        card.style.display = match ? '' : 'none';
        if (match) visibleCount += 1;
    });

    productMeta.textContent = visibleCount + (visibleCount === 1 ? ' product available' : ' products available');
    emptyState.classList.toggle('show', visibleCount === 0);
}

searchInput.addEventListener('input', filterProducts);

// Reveal cards on scroll
function revealOnScroll() {
    const revealItems = document.querySelectorAll('.reveal:not(.visible)');
    const triggerPoint = window.innerHeight * 0.9;

    revealItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.top <= triggerPoint) {
            item.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', revealOnScroll, { passive: true });
window.addEventListener('load', () => {
    revealOnScroll();
    filterProducts();

    // Animate the hero offer bar
    if (offerBar) {
        requestAnimationFrame(() => {
            offerBar.style.width = '72%';
        });
    }
});
