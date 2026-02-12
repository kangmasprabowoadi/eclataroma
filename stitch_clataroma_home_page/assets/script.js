// Dark mode toggle
function toggleDarkMode() {
    const html = document.documentElement;
    const isDark = html.classList.contains('dark');
    if (isDark) {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
}

// Initialize theme
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
    }
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(name, price, image) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price: parseFloat(price.replace(/[^\d.]/g, '')), quantity: 1, image });
    }
    saveCart();
    updateCartDisplay();
    alert(`${name} added to cart!`);
}

function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            saveCart();
            updateCartDisplay();
        }
    }
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    updateCartDisplay();
}

function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartDisplay() {
    // Update cart count in navbar
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    // Update cart page if exists
    const cartItems = document.querySelector('.cart-items');
    if (cartItems) {
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="w-20 h-24 object-cover rounded">
                <div>
                    <h3>${item.name}</h3>
                    <p>Rp ${(item.price * 1000).toLocaleString()}</p>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.name}', 1)">+</button>
                    </div>
                    <button onclick="removeFromCart('${item.name}')">Remove</button>
                </div>
            `;
            cartItems.appendChild(itemElement);
        });
    }

    // Update totals
    const subtotalElement = document.querySelector('.subtotal');
    const totalElement = document.querySelector('.total');
    if (subtotalElement && totalElement) {
        const subtotal = calculateTotal();
        const shipping = 25000; // Fixed shipping
        const total = subtotal + shipping;
        subtotalElement.textContent = `Rp ${(subtotal * 1000).toLocaleString()}`;
        totalElement.textContent = `Rp ${(total * 1000).toLocaleString()}`;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartDisplay();

    // Add dark mode toggle listener
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
});
