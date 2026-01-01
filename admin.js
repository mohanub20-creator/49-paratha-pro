// admin.js
const adminUser = 'admin';
const adminPass = 'admin';

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    if (user === adminUser && pass === adminPass) {
        document.getElementById('login').style.display = 'none';
        document.getElementById('admin').style.display = 'block';
        renderAdminMenu();
        renderOrders();
    } else {
        alert('Invalid credentials');
    }
});

let menu = JSON.parse(localStorage.getItem('menu')) || [];

function renderAdminMenu() {
    const list = document.getElementById('menu-list');
    list.innerHTML = '';
    menu.forEach((item, index) => {
        const div = document.createElement('div');
        div.innerHTML = `
            <p>ID: ${item.id}, Category: ${item.category}, Price: ₹${item.price}, Image: ${item.image}</p>
            <button onclick="editItem(${index})">Edit</button>
            <button onclick="deleteItem(${index})">Delete</button>
        `;
        list.appendChild(div);
    });
}

function editItem(index) {
    const item = menu[index];
    document.getElementById('edit-id').value = index;
    document.getElementById('item-id').value = item.id;
    document.getElementById('category').value = item.category;
    document.getElementById('price').value = item.price;
    document.getElementById('image').value = item.image;
}

function deleteItem(index) {
    menu.splice(index, 1);
    localStorage.setItem('menu', JSON.stringify(menu));
    renderAdminMenu();
}

document.getElementById('menu-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const editIndex = document.getElementById('edit-id').value;
    const item = {
        id: document.getElementById('item-id').value,
        category: document.getElementById('category').value,
        price: parseInt(document.getElementById('price').value),
        image: document.getElementById('image').value
    };
    if (editIndex !== '') {
        menu[editIndex] = item;
    } else {
        menu.push(item);
    }
    localStorage.setItem('menu', JSON.stringify(menu));
    renderAdminMenu();
    document.getElementById('menu-form').reset();
    document.getElementById('edit-id').value = '';
});

function renderOrders() {
    const list = document.getElementById('orders-list');
    list.innerHTML = '';
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.forEach((order, index) => {
        const div = document.createElement('div');
        div.innerHTML = `
            <p>Order ID: ${order.id}</p>
            <p>Customer: ${order.customer.name}, ${order.customer.mobile}</p>
            <p>Address: ${order.customer.address}, ${order.customer.pin}</p>
            <p>Items: ${order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</p>
            <p>Total: ₹${order.total}</p>
            <p>Status: ${order.status}</p>
            <select onchange="updateStatus(${index}, this.value)">
                <option ${order.status === 'New' ? 'selected' : ''}>New</option>
                <option ${order.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
                <option ${order.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
                <option ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
            </select>
        `;
        list.appendChild(div);
    });
}

function updateStatus(index, status) {
    const orders = JSON.parse(localStorage.getItem('orders'));
    orders[index].status = status;
    localStorage.setItem('orders', JSON.stringify(orders));
    renderOrders();
}