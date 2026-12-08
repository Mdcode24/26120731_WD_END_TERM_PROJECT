let products = [
    {
        id: 101,
        title: "Glutathione & Vitamin C Facial Kit (10 Sessions)",
        category: "skincare",
        price: 3499,
        stock: 25,
        discount: "15% OFF Salon Pack",
        wholesaler: "DermaGlow India Suppliers",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 102,
        title: "Keratin Smooth Hair Treatment Ampoules (500ml)",
        category: "haircare",
        price: 2800,
        stock: 40,
        discount: "20% OFF Bulk Offer",
        wholesaler: "Apex Hair Care Distributors",
        image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 103,
        title: "HD Waterproof Bridal Makeup Palette Box",
        category: "makeup",
        price: 4999,
        stock: 12,
        discount: "Special Wholesaler Deal",
        wholesaler: "Glamour Zone Wholesale",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 104,
        title: "Professional Multi-Function Facial Steamer Machine",
        category: "equipment",
        price: 45000,
        discount: "30% OFF Flash Clearance",
        stock: 5,
        wholesaler: "National Salon Machinery Co.",
        image: "https://images.unsplash.com/photo-1512290900673-7002fffe949f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 105,
        title: "Organic Honey Wax Cubes (5KG) + 1000 Eyebrow Threads",
        category: "essentials",
        price: 1850,
        discount: "Buy 2 Get 1 Free Wax Strip Pack",
        stock: 80,
        wholesaler: "City Essentials & Accessories",
        image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 106,
        title: "Bridal Heavy Kundan & Zardosi Jewellery Set (Rental & Sale)",
        category: "specials",
        price: 12500,
        discount: "Wholesaler Super Deal 35% OFF",
        stock: 8,
        wholesaler: "Royal Heritage Bridal Wholesalers",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80"
    }
];

// Orders Array
let orders = [];

document.addEventListener("DOMContentLoaded", () => {
    renderProducts(products);
    setupFilters();
    setupForms();
});

// Render Products Grid
function renderProducts(items) {
    const container = document.getElementById("productGrid");
    if (items.length === 0) {
        container.innerHTML = `<div class="col-12 text-center text-muted py-5">No items found in this category.</div>`;
        return;
    }

    container.innerHTML = items.map(item => `
        <div class="col-md-6 col-lg-4">
            <div class="card card-magical h-100 p-3 d-flex flex-column">
                <div class="position-relative">
                    <img src="${item.image}" class="card-img-top rounded-3" style="height:210px; object-fit:cover;" alt="${item.title}">
                    ${item.discount ? `<span class="badge badge-offer position-absolute top-0 end-0 m-2">${item.discount}</span>` : ''}
                </div>
                <div class="card-body p-2 d-flex flex-column flex-grow-1">
                    <span class="badge badge-category text-uppercase font-monospace mb-2 w-auto me-auto">${item.category}</span>
                    <h5 class="fw-bold text-chocolate brand-font mb-2">${item.title}</h5>
                    <p class="small text-muted mb-2"><i class="bi bi-shop me-1"></i>Wholesaler: ${item.wholesaler}</p>
                    <div class="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
                        <div>
                            <div class="fs-4 fw-bold text-rose-gold">₹${item.price.toLocaleString('en-IN')}</div>
                            <small class="text-muted">${item.stock} units available</small>
                        </div>
                        <button class="btn btn-rose-gold px-3 rounded-pill" onclick="openCheckout(${item.id})">
                            Order Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Category Filter Controller
function setupFilters() {
    const buttons = document.querySelectorAll("#categoryFilters button");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => {
                b.classList.remove("active", "btn-rose-gold");
                b.classList.add("btn-chocolate-outline");
            });
            btn.classList.add("active", "btn-rose-gold");
            btn.classList.remove("btn-chocolate-outline");

            const category = btn.dataset.category;
            if (category === "all") {
                renderProducts(products);
            } else {
                renderProducts(products.filter(p => p.category === category));
            }
        });
    });
}

// Open Checkout Modal
function openCheckout(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById("selectedProductId").value = product.id;
    document.getElementById("checkoutItemTitle").innerText = product.title;
    document.getElementById("checkoutTotalAmount").innerText = `₹${product.price.toLocaleString('en-IN')}`;
    document.getElementById("orderQtyInput").value = 1;

    // Recalculate price on quantity change
    document.getElementById("orderQtyInput").oninput = (e) => {
        const qty = parseInt(e.target.value) || 1;
        const total = qty * product.price;
        document.getElementById("checkoutTotalAmount").innerText = `₹${total.toLocaleString('en-IN')}`;
    };

    const modal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    modal.show();
}

// Form Handlers
function setupForms() {
    document.getElementById("wholesalerAddForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const newProduct = {
            id: Date.now(),
            title: document.getElementById("productTitleInput").value,
            category: document.getElementById("productCategoryInput").value,
            price: parseFloat(document.getElementById("productPriceInput").value),
            stock: parseInt(document.getElementById("productStockInput").value),
            discount: document.getElementById("productDiscountInput").value || null,
            wholesaler: document.getElementById("wholesalerNameInput").value,
            image: document.getElementById("productImageInput").value
        };

        products.unshift(newProduct);
        renderProducts(products);

        bootstrap.Modal.getInstance(document.getElementById('addProductModal')).hide();
        e.target.reset();
        alert("Wholesale item published successfully to the marketplace!");
    });

    document.getElementById("orderCheckoutForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const productId = parseInt(document.getElementById("selectedProductId").value);
        const product = products.find(p => p.id === productId);

        const qty = parseInt(document.getElementById("orderQtyInput").value);
        const totalAmount = qty * product.price;
        
        // Calculate Delivery Window (2 Days from current date)
        const now = new Date();
        const deliveryDate = new Date(now);
        deliveryDate.setDate(now.getDate() + 2);
        
        const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const formattedDeliveryDate = deliveryDate.toLocaleDateString('en-IN', dateOptions);

        const newOrder = {
            ticketId: "GP-TKT-" + Math.floor(100000 + Math.random() * 900000),
            salonName: document.getElementById("salonNameInput").value,
            salonPhone: document.getElementById("salonPhoneInput").value,
            salonAddress: document.getElementById("salonAddressInput").value,
            paymentMode: document.getElementById("paymentModeInput").value,
            productTitle: product.title,
            wholesaler: product.wholesaler,
            qty: qty,
            totalBill: totalAmount,
            orderDate: now.toLocaleString('en-IN'),
            deliverySchedule: formattedDeliveryDate + " (10:00 AM - 04:00 PM)",
            status: "Dispatched & Confirmed"
        };

        orders.unshift(newOrder);
        renderWholesalerOrders();
        showTicket(newOrder);

        bootstrap.Modal.getInstance(document.getElementById('checkoutModal')).hide();
        e.target.reset();
    });
}

function renderWholesalerOrders() {
    const tableBody = document.getElementById("wholesalerOrderTable");
    if (orders.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">No active salon orders received yet.</td></tr>`;
        return;
    }

    tableBody.innerHTML = orders.map(ord => `
        <tr>
            <td class="fw-bold text-rose-gold font-monospace">${ord.ticketId}</td>
            <td>
                <div class="fw-bold">${ord.salonName}</div>
                <small class="text-muted"><i class="bi bi-telephone me-1"></i>${ord.salonPhone}</small>
            </td>
            <td><small class="text-secondary">${ord.salonAddress}</small></td>
            <td>
                <div>${ord.productTitle}</div>
                <small class="badge bg-secondary">Qty: ${ord.qty}</small>
            </td>
            <td>
                <div class="fw-bold text-chocolate">₹${ord.totalBill.toLocaleString('en-IN')}</div>
                <small class="text-success"><i class="bi bi-check-circle me-1"></i>${ord.paymentMode}</small>
            </td>
            <td><small class="fw-semibold text-dark">${ord.deliverySchedule}</small></td>
            <td><span class="badge bg-success">${ord.status}</span></td>
        </tr>
    `).join('');
}

function showTicket(order) {
    const container = document.getElementById("printableTicket");
    container.innerHTML = `
        <div class="text-center pb-3 mb-3 border-bottom border-dark">
            <h3 class="fw-bold text-chocolate brand-font mb-1"><i class="bi bi-magic text-rose-gold me-2"></i>GlowPro B2B Delivery Ticket</h3>
            <p class="text-muted small mb-0">Wholesale Receipt & Salon Order Tracking Pass</p>
        </div>
        <div class="row g-2 mb-3 small">
            <div class="col-6"><strong>Ticket ID:</strong> <span class="font-monospace text-rose-gold">${order.ticketId}</span></div>
            <div class="col-6 text-end"><strong>Date & Time:</strong> ${order.orderDate}</div>
        </div>
        <div class="p-3 bg-light rounded-3 mb-3 border">
            <h6 class="fw-bold text-chocolate mb-2"><i class="bi bi-shop me-2"></i>Salon Details</h6>
            <div><strong>Salon:</strong> ${order.salonName}</div>
            <div><strong>Contact:</strong> ${order.salonPhone}</div>
            <div><strong>Delivery Address:</strong> ${order.salonAddress}</div>
        </div>
        <div class="p-3 bg-light rounded-3 mb-3 border">
            <h6 class="fw-bold text-chocolate mb-2"><i class="bi bi-box-seam me-2"></i>Order Summary</h6>
            <div><strong>Supplier:</strong> ${order.wholesaler}</div>
            <div><strong>Item:</strong> ${order.productTitle}</div>
            <div><strong>Quantity:</strong> ${order.qty}</div>
            <div class="mt-2 pt-2 border-top d-flex justify-content-between">
                <span><strong>Total Paid / Payable:</strong></span>
                <span class="fw-bold text-rose-gold fs-5">₹${order.totalBill.toLocaleString('en-IN')}</span>
            </div>
        </div>
        <div class="alert alert-warning mb-0 small text-center fw-bold">
            <i class="bi bi-calendar-event me-2"></i>Scheduled Delivery Window: <br>
            <span class="fs-6 text-dark">${order.deliverySchedule}</span>
        </div>
    `;

    const ticketModal = new bootstrap.Modal(document.getElementById('ticketModal'));
    ticketModal.show();
}