// script.js - Refactored, modular JavaScript with fixes

// Translations
const translations = {
    en: {
        heroWelcome: 'Welcome to 49 Parathas',
        heroDesc: 'Fresh, hot parathas delivered directly to you!',
        orderNow: 'Order Now',
        singleParathasTitle: 'Single Parathas',
        comboOffersTitle: 'Combo Offers',
        addToCart: 'Add to Cart',
        cartTitle: 'Your Cart',
        subtotal: 'Subtotal: ₹',
        deliveryCharge: 'Delivery: ₹40 (free over ₹200)',
        total: 'Total: ₹',
        clearCart: 'Clear Cart',
        orderWhatsapp: 'Order on WhatsApp',
        proceedCheckout: 'Proceed to Checkout',
        checkoutTitle: 'Checkout',
        nameLabel: 'Name:',
        nameError: 'Please enter your name.',
        mobileLabel: 'Mobile Number:',
        mobileError: 'Please enter a valid 10-digit mobile number.',
        addressLabel: 'Full Delivery Address:',
        addressError: 'Please enter your address.',
        pincodeLabel: 'Pincode:',
        pincodeError: 'Please enter a valid 6-digit pincode.',
        paymentModeLabel: 'Payment Mode:',
        upi: 'UPI',
        cod: 'Cash on Delivery',
        confirmOrder: 'Confirm Order',
        summaryTitle: 'Order Summary',
        editCart: 'Edit Cart',
        cancel: 'Cancel',
        confirm: 'Confirm',
        thankYou: 'Thank You!',
        orderMessage: 'Your order ID: ',
        estimatedDelivery: 'Estimated Delivery: ',
        backHome: 'Back to Home',
        removeConfirm: 'Are you sure you want to remove this item?',
        cartEmpty: 'Your cart is empty. Add items to order.',
        langToggle: 'हिंदी'
    },
    hi: {
        heroWelcome: '49 पराठों में आपका स्वागत है',
        heroDesc: 'ताज़ा, गर्म पराठे सीधे आपके घर पर!',
        orderNow: 'अभी ऑर्डर करें',
        singleParathasTitle: 'एकल पराठे',
        comboOffersTitle: 'कॉम्बो ऑफर',
        addToCart: 'कार्ट में जोड़ें',
        cartTitle: 'आपका कार्ट',
        subtotal: 'उप-कुल: ₹',
        deliveryCharge: 'डिलीवरी: ₹40 (₹200 से ऊपर मुफ्त)',
        total: 'कुल: ₹',
        clearCart: 'कार्ट साफ़ करें',
        orderWhatsapp: 'व्हाट्सएप पर ऑर्डर',
        proceedCheckout: 'चेकआउट पर जाएँ',
        checkoutTitle: 'चेकआउट',
        nameLabel: 'नाम:',
        nameError: 'कृपया अपना नाम दर्ज करें।',
        mobileLabel: 'मोबाइल नंबर:',
        mobileError: 'कृपया वैध 10-अंकीय मोबाइल नंबर दर्ज करें।',
        addressLabel: 'पूर्ण डिलीवरी पता:',
        addressError: 'कृपया अपना पता दर्ज करें।',
        pincodeLabel: 'पिनकोड:',
        pincodeError: 'कृपया वैध 6-अंकीय पिनकोड दर्ज करें।',
        paymentModeLabel: 'भुगतान मोड:',
        upi: 'UPI',
        cod: 'कैश ऑन डिलीवरी',
        confirmOrder: 'ऑर्डर की पुष्टि करें',
        summaryTitle: 'ऑर्डर सारांश',
        editCart: 'कार्ट संपादित करें',
        cancel: 'रद्द करें',
        confirm: 'पुष्टि करें',
        thankYou: 'धन्यवाद!',
        orderMessage: 'आपका ऑर्डर आईडी: ',
        estimatedDelivery: 'अनुमानित डिलीवरी: ',
        backHome: 'घर पर वापस',
        removeConfirm: 'क्या आप इस आइटम को हटाना चाहते हैं?',
        cartEmpty: 'आपका कार्ट खाली है। ऑर्डर करने के लिए आइटम जोड़ें।',
        langToggle: 'English'
    }
};

// State
let currentLang = localStorage.getItem('lang') || 'en';
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let menu = JSON.parse(localStorage.getItem('menu')) || [
    { id: 'aloo', category: 'single', name: 'Aloo Paratha', price: 50, image: 'https://images.archanaskitchen.com/images/recipe-collection/recipe-collections/Indian_Paratha_586e44338b.jpg' },
    { id: 'paneer', category: 'single', name: 'Paneer Paratha', price: 60, image: 'https://images.archanaskitchen.com/images/recipe-collection/recipe-collections/Indian_Paratha_586e44338b.jpg' },
    { id: 'gobhi', category: 'single', name: 'Gobhi Paratha', price: 50, image: 'https://images.archanaskitchen.com/images/recipe-collection/recipe-collections/Indian_Paratha_586e44338b.jpg' },
    { id: 'combo1', category: 'combo', name: 'Paratha Combo (2 Aloo + Curd + Pickle)', price: 150, image: 'https://images.archanaskitchen.com/images/recipe-collection/recipe-collections/Indian_Paratha_586e44338b.jpg' },
    { id: 'combo2', category: 'combo', name: 'Family Combo (4 Mixed + Lassi)', price: 250, image: 'https://images.archanaskitchen.com/images/recipe-collection/recipe-collections/Indian_Paratha_586e44338b.jpg' }
];

// Utility
function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getTranslation(key) {
    return translations[currentLang][key] || key;
}

// UI Updates
function updateTexts() {
    document.getElementById('hero-welcome').textContent = getTranslation('heroWelcome');
    document.getElementById('hero-desc').textContent = getTranslation('heroDesc');
    document.getElementById('order-now').textContent = getTranslation('orderNow');
    document.getElementById('single-parathas-title').textContent = getTranslation('singleParathasTitle');
    document.getElementById('combo-offers-title').textContent = getTranslation('comboOffersTitle');
    document.getElementById('cart-title').textContent = getTranslation('cartTitle');
    document.getElementById('checkout-title').textContent = getTranslation('checkoutTitle');
    document.querySelector('label[for="name"]').textContent = getTranslation('nameLabel');
    document.getElementById('name-error').textContent = getTranslation('nameError');
    document.querySelector('label[for="mobile"]').textContent = getTranslation('mobileLabel');
    document.getElementById('mobile-error').textContent = getTranslation('mobileError');
    document.querySelector('label[for="address"]').textContent = getTranslation('addressLabel');
    document.getElementById('address-error').textContent = getTranslation('addressError');
    document.querySelector('label[for="pincode"]').textContent = getTranslation('pincodeLabel');
    document.getElementById('pincode-error').textContent = getTranslation('pincodeError');
    document.querySelector('label[for="payment-mode"]').textContent = getTranslation('paymentModeLabel');
    document.getElementById('payment-mode').options[0].text = getTranslation('upi');
    document.getElementById('payment-mode').options[1].text = getTranslation('cod');
    document.getElementById('payment-done').textContent = getTranslation('confirmOrder');
    document.getElementById('modal-title').textContent = getTranslation('summaryTitle');
    document.getElementById('edit-cart').textContent = getTranslation('editCart');
    document.getElementById('cancel-order').textContent = getTranslation('cancel');
    document.getElementById('confirm-summary').textContent = getTranslation('confirm');
    document.getElementById('confirmation-title').textContent = getTranslation('thankYou');
    document.getElementById('confirmation-message').textContent = getTranslation('orderMessage');
    document.getElementById('back-home').textContent = getTranslation('backHome');
    document.getElementById('clear-cart').textContent = getTranslation('clearCart');
    document.getElementById('order-whatsapp').textContent = getTranslation('orderWhatsapp');
    document.getElementById('proceed-checkout').textContent = getTranslation('proceedCheckout');
    document.getElementById('lang-toggle').textContent = getTranslation('langToggle');
    document.getElementById('cart-message').textContent = getTranslation('cartEmpty');
    renderMenu(); // Re-render to update buttons
}

// Section Navigation
function showSection(id) {
    ['hero', 'menu', 'cart', 'checkout', 'confirmation'].forEach(sec => document.getElementById(sec).style.display = 'none');
    document.getElementById(id).style.display = 'block';
    if (id === 'cart') renderCart();
    if (id === 'menu') renderMenu();
    document.getElementById('mobile-nav').classList.remove('open');
}

// Menu Rendering
function renderMenu() {
    const singleContainer = document.getElementById('single-parathas');
    const comboContainer = document.getElementById('combo-offers');
    singleContainer.innerHTML = '';
    comboContainer.innerHTML = '';
    menu.forEach(item => {
        const container = item.category === 'single' ? singleContainer : comboContainer;
        const itemEl = document.createElement('div');
        itemEl.className = 'menu-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/250x180?text=Paratha'" loading="lazy">
            <h3>${item.name}</h3>
            <p class="price">₹${item.price}</p>
            ${item.category === 'single' ? `
                <div class="quantity-selector">
                    <button onclick="changeQty('${item.id}', -1)" aria-label="Decrease quantity">-</button>
                    <span id="qty-${item.id}">1</span>
                    <button onclick="changeQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
                </div>
            ` : ''}
            <button class="add-to-cart" onclick="addToCart('${item.id}')">${getTranslation('addToCart')}</button>
        `;
        container.appendChild(itemEl);
    });
}

function changeQty(id, delta) {
    const qtySpan = document.getElementById(`qty-${id}`);
    let qty = parseInt(qtySpan.textContent) + delta;
    if (qty < 1) qty = 1;
    qtySpan.textContent = qty;
}

function addToCart(id) {
    const item = menu.find(i => i.id === id);
    const qty = item.category === 'single' ? parseInt(document.getElementById(`qty-${id}`).textContent) : 1;
    const cartItem = cart.find(i => i.id === id);
    if (cartItem) {
        cartItem.qty += qty;
    } else {
        cart.push({...item, qty});
    }
    saveToStorage('cart', cart);
    updateCartCount();
}

// Cart Management
function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.reduce((acc, item) => acc + item.qty, 0);
}

function renderCart() {
    const itemsContainer = document.getElementById('cart-items');
    itemsContainer.innerHTML = '';
    if (cart.length === 0) {
        document.getElementById('cart-message').style.display = 'block';
        document.getElementById('proceed-checkout').disabled = true;
    } else {
        document.getElementById('cart-message').style.display = 'none';
        document.getElementById('proceed-checkout').disabled = false;
        cart.forEach((item, idx) => {
            const cartEl = document.createElement('div');
            cartEl.className = 'cart-item';
            cartEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/50?text=Paratha'" loading="lazy">
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price} x ${item.qty} = ₹${item.price * item.qty}</p>
                </div>
                <div class="quantity-selector">
                    <button onclick="updateCartQty(${idx}, -1)" aria-label="Decrease">-</button>
                    <span>${item.qty}</span>
                    <button onclick="updateCartQty(${idx}, 1)" aria-label="Increase">+</button>
                </div>
                <button onclick="removeFromCart(${idx})" aria-label="Remove">×</button>
            `;
            itemsContainer.appendChild(cartEl);
        });
    }
    updateSummary();
}

function updateCartQty(idx, delta) {
    cart[idx].qty += delta;
    if (cart[idx].qty < 1) cart[idx].qty = 1;
    saveToStorage('cart', cart);
    renderCart();
    updateCartCount();
}

function removeFromCart(idx) {
    if (confirm(getTranslation('removeConfirm'))) {
        cart.splice(idx, 1);
        saveToStorage('cart', cart);
        renderCart();
        updateCartCount();
    }
}

function updateSummary() {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const delivery = subtotal >= 200 ? 0 : 40;
    const total = subtotal + delivery;
    document.getElementById('subtotal').textContent = getTranslation('subtotal') + subtotal;
    document.getElementById('delivery-charge').textContent = getTranslation('deliveryCharge');
    document.getElementById('total').textContent = getTranslation('total') + total;
}

// Language
function toggleLang() {
    currentLang = currentLang === 'en' ? 'hi' : 'en';
    saveToStorage('lang', currentLang);
    updateTexts();
}

// Modal
function showSummaryModal() {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const delivery = subtotal >= 200 ? 0 : 40;
    const total = subtotal + delivery;
    document.getElementById('summary-items').innerHTML = cart.map(item => `<p>${item.qty} x ${item.name} - ₹${item.price * item.qty}</p>`).join('');
    document.getElementById('summary-total').innerHTML = `<p>${getTranslation('total')}${total}</p>`;
    document.getElementById('summary-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('summary-modal').style.display = 'none';
}

// Order Processing
function sendWhatsAppOrder(order) {
    const date = new Date().toLocaleString();
    const items = order.items.map(i => `${i.qty} x ${i.name} @ ₹${i.price} = ₹${i.qty * i.price}`).join('\n');
    const msg = `Order ID: ${order.id}\nDate/Time: ${date}\nCustomer Name: ${order.customer.name}\nPhone: ${order.customer.mobile}\nAddress: ${order.customer.address}\nDelivery type: Delivery\nItems:\n${items}\nTotal: ₹${order.total}\nPayment mode: ${order.payment}`;
    window.open(`https://wa.me/917248700377?text=${encodeURIComponent(msg)}`, '_blank');
}

function processOrder() {
    const form = document.getElementById('checkout-form');
    let valid = true;
    ['name', 'mobile', 'address', 'pincode'].forEach(field => {
        const input = document.getElementById(field);
        const error = document.getElementById(`${field}-error`);
        if (!input.checkValidity()) {
            error.style.display = 'block';
            valid = false;
        } else {
            error.style.display = 'none';
        }
    });
    if (!valid) return;
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const delivery = subtotal >= 200 ? 0 : 40;
    const total = subtotal + delivery;
    const orderId = 'ORD-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const order = {
        id: orderId,
        items: cart.map(item => ({...item})),
        total,
        customer: {
            name: document.getElementById('name').value,
            mobile: document.getElementById('mobile').value,
            address: document.getElementById('address').value,
            pin: document.getElementById('pincode').value
        },
        payment: document.getElementById('payment-mode').value === 'cod' ? 'COD' : 'UPI',
        deliveryType: 'Delivery'
    };
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    saveToStorage('orders', orders);
    sendWhatsAppOrder(order);
    document.getElementById('order-id').textContent = orderId;
    document.getElementById('confirmation-summary').innerHTML = order.items.map(i => `<p>${i.qty} x ${i.name} - ₹${i.price * i.qty}</p>`).join('') + `<p>Total: ₹${total}</p>`;
    showSection('confirmation');
    localStorage.setItem('timerStart', Date.now());
    startTimer();
    cart = [];
    saveToStorage('cart', cart);
    updateCartCount();
    form.reset();
}

// Timer
function startTimer() {
    let time = 30 * 60 * 1000; // 30 min
    const start = parseInt(localStorage.getItem('timerStart')) || Date.now();
    const elapsed = Date.now() - start;
    time -= elapsed;
    if (time <= 0) {
        document.getElementById('timer').textContent = '00:00';
        return;
    }
    const interval = setInterval(() => {
        const min = Math.floor(time / 60000);
        const sec = Math.floor((time % 60000) / 1000).toString().padStart(2, '0');
        document.getElementById('timer').textContent = `${min}:${sec}`;
        time -= 1000;
        if (time <= 0) {
            clearInterval(interval);
            document.getElementById('timer').textContent = '00:00';
        }
    }, 1000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    updateTexts();
    renderMenu();
    updateCartCount();
    if (localStorage.getItem('timerStart')) startTimer();
    document.getElementById('lang-toggle').addEventListener('click', toggleLang);
    document.getElementById('hamburger').addEventListener('click', () => document.getElementById('mobile-nav').classList.add('open'));
    document.getElementById('close-nav').addEventListener('click', () => document.getElementById('mobile-nav').classList.remove('open'));
    document.getElementById('order-now').addEventListener('click', () => showSection('menu'));
    document.getElementById('view-cart').addEventListener('click', () => showSection('cart'));
    document.getElementById('clear-cart').addEventListener('click', () => {
        if (confirm('Clear cart?')) {
            cart = [];
            saveToStorage('cart', cart);
            renderCart();
            updateCartCount();
        }
    });
    document.getElementById('order-whatsapp').addEventListener('click', () => {
        if (cart.length === 0) return alert(getTranslation('cartEmpty'));
        const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
        const delivery = subtotal >= 200 ? 0 : 40;
        const total = subtotal + delivery;
        const order = {
            id: 'WP-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
            items: cart,
            total,
            customer: {name: 'WhatsApp User', mobile: '', address: '', pin: ''},
            payment: 'Discuss on WhatsApp',
            deliveryType: 'Delivery'
        };
        sendWhatsAppOrder(order);
    });
    document.getElementById('proceed-checkout').addEventListener('click', () => {
        if (cart.length === 0) return;
        showSummaryModal();
    });
    document.getElementById('confirm-summary').addEventListener('click', () => {
        closeModal();
        showSection('checkout');
    });
    document.getElementById('edit-cart').addEventListener('click', () => {
        closeModal();
        showSection('cart');
    });
    document.getElementById('cancel-order').addEventListener('click', closeModal);
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.getElementById('payment-mode').addEventListener('change', e => {
        document.getElementById('payment-section').style.display = e.target.value === 'upi' ? 'block' : 'none';
    });
    document.getElementById('payment-done').addEventListener('click', processOrder);
    document.getElementById('back-home').addEventListener('click', () => showSection('hero'));
    // UPI buttons with fallback
    const upiLinks = {
        phonepe: 'phonepe://pay?pa=7248700377@ybl&pn=49%20Parathas&am={am}&cu=INR',
        gpay: 'tez://upi/pay?pa=physicsfables@okhdfcbank&pn=49%20Parathas&am={am}&cu=INR',
        paytm: 'paytmmp://pay?pa=7248700377@ptaxis&pn=49%20Parathas&am={am}&cu=INR'
    };
    ['phonepe-link', 'gpay-link', 'paytm-link'].forEach(id => {
        document.getElementById(id).addEventListener('click', e => {
            e.preventDefault();
            const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
            const delivery = subtotal >= 200 ? 0 : 40;
            const total = subtotal + delivery;
            let link = upiLinks[id.split('-')[0]].replace('{am}', total);
            window.location.href = link;
        });
    });
});