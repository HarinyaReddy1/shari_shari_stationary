// Firebase Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getFirestore, collection, getDocs, doc, setDoc, addDoc, query, where } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyC5FiDFG4Ec8qqt3qJHOnZE2mQLSXWRGSw",
  authDomain: "shari-shari-stationary.firebaseapp.com",
  projectId: "shari-shari-stationary",
  storageBucket: "shari-shari-stationary.firebasestorage.app",
  messagingSenderId: "369781323444",
  appId: "1:369781323444:web:d52202ed8d11012efd89e1",
  measurementId: "G-YRJDGTW2E5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let products = [];
let cart = [];
let currentUser = null;
let isAuthResolved = false;

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartIcon = document.getElementById('cart-icon');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout');
const checkoutForm = document.getElementById('checkout-form');
const searchInput = document.getElementById('search-input');

const successModal = document.getElementById('success-modal');
const closeSuccessBtn = document.getElementById('close-success');

const initialProducts = [
    {
        id: 1,
        name: "Pentonic 0.7 mm Ball Pen Blister Pack",
        description: "Black Body | Blue Ink | Set of 10 Pens x 1 Packs",
        price: 100.00,
        image: "https://m.media-amazon.com/images/I/61xCemGudPS._AC_UF1000,1000_QL80_.jpg"
    },
    {
        id: 2,
        name: "Fevicryl 10 Shade Acrylic Color Kit",
        description: "The Fevicryl Acrylic Sunflower Kit comprises of vibrant painting colors and refined shades that work across a wide variety of mediums. Apply these paints to various surfaces like wood, canvas, leather, terracotta and even fabrics.",
        price: 249.00,
        image: "https://kundantraders.co.in/cdn/shop/files/Fevicryl10ShadeAcrylicColorKit_2_540x.jpg?v=1726663284"
    },
    {
        id: 3,
        name: "Camel Wax Crayons - Jumbo, 12 Shades, 1 pc (Get 1 Glitter Free)",
        description: "Camlin Wax Crayons - Jumbo, 12 Shades + 1 Glitter Free 1 pc. Camlin Wax Crayons Jumbo opens doors of imagination for your child. Besides developing motor skills, colour recognition abilities and hand-eye coordination, our crayons also allow your child to explore new colourful possibilities. Made of special non-toxic materials, our crayons are child-safe and conform to international safety standard EN 71-3.",
        price: 58.00,
        image: "https://www.bbassets.com/media/uploads/p/xl/40072702_3-camlin-wax-crayons-jumbo-12-shades-1-glitter-free.jpg"
    },
    {
        id: 4,
        name: "Pidilite Fevistik Super Glue Stick",
        description: "Fevistik is a super convenient format that makes pasting a non-messy, non-staining job. Hassle-free and easy to use, Fevistick made sticking clean and convenient through its innovative rotary gluestick form.",
        price: 15.00,
        image: "https://www.quickpantry.in/cdn/shop/products/pidilite-fevistik-super-glue-stick-quick-pantry-2.jpg?v=1710538650"
    },
    {
        id: 5,
        name: "DOMS FIXY FIX GLUE STICK 8GM",
        description: "A non-toxic white adhesive glue in a stick form. It is safe to use for children and can be used on paper, cardboard and craft materials.",
        price: 86.00,
        image: "https://www.domsindia.com/cdn/shop/products/1_cd8ef20b-768d-4339-be24-72a1f1a226ff_540x.webp?v=1731879278"
    },
    {
        id: 6,
        name: "Haldiram's Premium Sweets Box",
        description: "Assorted traditional Indian sweets including Kaju Katli, Ladoo, and Barfi.",
        price: 650.00,
        image: "https://kavithaenterprises.in/cdn/shop/files/WhatsAppImage2024-07-26at17.17.55_1.jpg?v=1721995874&width=990"
    },
    {
        id: 7,
        name: "Glue Gun Stick",
        description: "High-quality material: will hot melt adhesive stick is made from safety eva, sbs, wax, eco-friendly material, non toxic smell, do no harm to our body. Clean & Clear: strong adhesive holds in extra white clear",
        price: 85.00,
        image: "https://images.unsplash.com/photo-1608248593842-8021c6a1e35d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "Scotch Multi-Purpose Scissor Stainless Steel 6 Inch",
        description: "The Scotch Multi-Purpose Scissor, with a 6-inch (15.24 cm) length, is designed for precision cutting in a wide range of tasks. Made from high-quality stainless steel, these scissors deliver sharp, clean cuts through paper, fabric, cardboard, and other everyday materials. The vibrant red soft grip handles provide exceptional comfort and control, reducing hand fatigue during extended use.",
        price: 280.00,
        image: "https://static1.industrybuying.com/products/office-supplies/scissors/OFF.SCI.332893606_1747109908716.webp"
    },
    {
        id: 9,
        name: "GORILLA Scissor Medium Size GS-17 | Stainless Steel, for Paper and School Craft",
        description: "Extra Sharp Stainless Steel Blades Cuts cleanly through felt, fabric, etc.Rubber grip inner side of handleSmooth open & close action Ideal for Office, School, Home, etc.",
        price: 85.00,
        image: "https://www.shaanstationery.com/image/cachewebp/catalog/icc/gorilla-scissor-gs-17-pack-group-1000x1000.webp"
    },
    {
        id: 10,
        name: "Premium Stapler with 1000 Staples",
        description: "Durable mechanism for consistent stapling. Effortless operation and comfortable grip. Built-in staple remover at the base. Includes 1000 high-quality staples. Ideal for home, office, and school use.",
        price: 143.00,
        image: "https://media.istockphoto.com/id/1172144762/photo/office-stappler-isolated-over-white.jpg?s=612x612&w=0&k=20&c=46aAvJMkVSerX3FsmrEwwN4v6MhZat7KR0Zt2NCg-qk="
    },
    {
        id: 11,
        name: "AMB Mini stappler Mini Mini Mini Stapler with pin set (Set of 1, Multicolor)",
        description: "Durable mechanism for consistent stapling. Effortless operation and comfortable grip. Built-in staple remover at the base. Includes 1000 high-quality staples. Ideal for home, office, and school use.",
        price: 85.00,
        image: "https://rukminim2.flixcart.com/image/1492/1492/xif0q/stapler-pin-remover/h/6/s/unicorn-color-portable-mini-stapler-with-staple-pins-set-500-original-imah7vfw8m3ywnad.jpeg?q=90"
    },
    {
        id: 12,
        name: "Kangaro FP-20 Paper Punch",
        description: "Durable mechanism for consistent punching. Effortless operation and comfortable grip.Ideal for home, office, and school use.",
        price: 143.00,
        image: "https://m.media-amazon.com/images/I/811DvhLhR5L._SX522_.jpg"
    }
];

// Initialize App
async function init() {
    createToastContainer();
    
    onAuthStateChanged(auth, async (user) => {
        currentUser = user;
        isAuthResolved = true;
        
        const isLoginPage = !!document.getElementById('login-form-page');
        
        if (!currentUser && !isLoginPage) {
            window.location.href = 'login.html';
            return;
        }
        
        if (currentUser && isLoginPage) {
            window.location.href = 'index.html';
            return;
        }

        const authLink = document.getElementById('auth-link');
        if (authLink) {
            if (currentUser) {
                authLink.textContent = 'Profile';
                authLink.href = 'profile.html';
            } else {
                authLink.textContent = 'Login';
                authLink.href = 'login.html';
            }
        }

        if (productGrid) {
            await fetchProducts();
            renderProducts();
        }
        
        if (document.getElementById('profile-email-page')) {
            setupProfilePage();
        }
    });

    if (document.getElementById('login-form-page')) {
        setupLoginPage();
    }

    setupEventListeners();
    setupInteractiveBackground();
}

function setupInteractiveBackground() {
    const pics = document.querySelectorAll('.floating-pic');
    if (pics.length === 0) return;

    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;

        pics.forEach(pic => {
            const speed = pic.getAttribute('data-speed');
            pic.style.transform = `translate(${x * speed}px, ${y * speed}px) rotate(${x * speed * 0.5}deg)`;
        });
    });
}

async function fetchProducts() {
    try {
        const querySnapshot = await getDocs(collection(db, "products"));
        if (querySnapshot.empty) {
            // Seed database
            console.log("Seeding products database...");
            for (let prod of initialProducts) {
                await setDoc(doc(db, "products", prod.id.toString()), prod);
            }
            products = initialProducts;
        } else {
            products = [];
            querySnapshot.forEach((doc) => {
                products.push(doc.data());
            });
        }
    } catch (error) {
        console.error('Error fetching products from Firebase:', error);
    }
}

function renderProducts(productsToRender = products) {
    productGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productGrid.innerHTML = '<p class="empty-cart-msg" style="grid-column: 1 / -1; font-size: 1.2rem; margin-top: 2rem;">No products match your search.</p>';
        return;
    }

    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">₹${product.price.toFixed(2)}</span>
                    <div style="display: flex; gap: 10px;">
                        <input type="number" id="qty-${product.id}" value="1" min="1" max="99" style="width: 50px; padding: 0.5rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-main); text-align: center;">
                        <button class="btn btn-primary" onclick="window.addToCart(${product.id})">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Make functions globally available for inline HTML handlers
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    const qtyInput = document.getElementById(`qty-${productId}`);
    const quantityToAdd = qtyInput ? parseInt(qtyInput.value) : 1;

    if (existingItem) {
        existingItem.quantity += quantityToAdd;
    } else {
        cart.push({ ...product, quantity: quantityToAdd });
    }

    updateCartUI();
    showToast(`Added ${quantityToAdd} ${product.name} to cart`);
};

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
        checkoutBtn.style.display = 'none';
    } else {
        checkoutBtn.style.display = 'block';
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name} (x${item.quantity})</h4>
                    <span class="cart-item-price">₹${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <div class="cart-item-actions">
                    <button class="remove-btn" onclick="window.removeFromCart(${item.id})">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `₹${total.toFixed(2)}`;
}

// Modals logic
function openModal(modal) { modal.classList.add('active'); }
function closeModal(modal) { modal.classList.remove('active'); }

function setupEventListeners() {
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const filteredProducts = products.filter(p => 
                p.name.toLowerCase().includes(searchTerm) || 
                p.description.toLowerCase().includes(searchTerm)
            );
            renderProducts(filteredProducts);
        });
    }

    if (cartIcon) cartIcon.addEventListener('click', () => openModal(cartModal));
    if (closeCartBtn) closeCartBtn.addEventListener('click', () => closeModal(cartModal));

    if (checkoutBtn) checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            closeModal(cartModal);
            openModal(checkoutModal);

            const checkoutItemsContainer = document.getElementById('checkout-items');
            const checkoutTotalDisplay = document.getElementById('checkout-total-display');
            
            checkoutItemsContainer.innerHTML = '';
            cart.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'checkout-item-mini';
                itemDiv.innerHTML = `
                    <span>${item.name} x${item.quantity}</span>
                    <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                `;
                checkoutItemsContainer.appendChild(itemDiv);
            });
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            checkoutTotalDisplay.textContent = `₹${total.toFixed(2)}`;
        }
    });
    if (closeCheckoutBtn) closeCheckoutBtn.addEventListener('click', () => closeModal(checkoutModal));
    if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', () => closeModal(successModal));

    if (checkoutForm) checkoutForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const customer = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value,
            paymentMethod: document.getElementById('payment').value
        };

        try {
            const orderDate = new Date();
            const deliveryDate = new Date(orderDate);
            deliveryDate.setDate(orderDate.getDate() + 5);

            const orderId = 'ORD-' + Math.floor(Math.random() * 1000000);
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const orderData = {
                orderId,
                date: orderDate.toISOString(),
                deliveryDate: deliveryDate.toISOString(),
                status: 'Processing',
                total,
                items: cart.length,
                userEmail: currentUser ? currentUser.email : null,
                customerInfo: customer,
                cartItems: cart
            };

            await addDoc(collection(db, "orders"), orderData);

            cart = [];
            updateCartUI();
            checkoutForm.reset();
            closeModal(checkoutModal);
            openModal(successModal);
        } catch (error) {
            console.error('Checkout error:', error);
            showToast('Checkout failed. Please try again.');
        }
    });

    [cartModal, checkoutModal, successModal].forEach(modal => {
        if (!modal) return;
        modal.addEventListener('click', (e) => {
            if (e.target === modal) { closeModal(modal); }
        });
    });
}

function setupLoginPage() {
    const loginFormPage = document.getElementById('login-form-page');
    if (!loginFormPage) return;
    
    loginFormPage.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email-page').value;
        const password = document.getElementById('login-password-page').value;
        
        try {
            await signInWithEmailAndPassword(auth, email, password);
            showToast('Logged in successfully!');
            setTimeout(() => window.location.href = 'index.html', 1000);
        } catch (error) {
            if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found') {
                // Auto register
                try {
                    await createUserWithEmailAndPassword(auth, email, password);
                    showToast('Account created and logged in!');
                    setTimeout(() => window.location.href = 'index.html', 1000);
                } catch (regError) {
                    showToast('Registration failed: ' + regError.message);
                }
            } else {
                showToast('Login failed: ' + error.message);
            }
        }
    });
}

async function setupProfilePage() {
    const profileEmailPage = document.getElementById('profile-email-page');
    const orderHistoryListPage = document.getElementById('order-history-list-page');
    if (!profileEmailPage || !currentUser) return;

    profileEmailPage.textContent = currentUser.email;
    
    try {
        const q = query(collection(db, "orders"), where("userEmail", "==", currentUser.email));
        const querySnapshot = await getDocs(q);
        
        if (querySnapshot.empty) {
            orderHistoryListPage.innerHTML = '<p>No orders yet.</p>';
        } else {
            orderHistoryListPage.innerHTML = '';
            // Sort by date descending
            const orders = [];
            querySnapshot.forEach(doc => orders.push(doc.data()));
            orders.sort((a, b) => new Date(b.date) - new Date(a.date));

            orders.forEach((order) => {
                const orderDateStr = new Date(order.date).toLocaleDateString();
                let deliveryStr = 'Pending';
                if (order.deliveryDate) {
                    deliveryStr = new Date(order.deliveryDate).toLocaleDateString();
                }

                const div = document.createElement('div');
                div.className = 'order-card';
                div.innerHTML = `
                    <div class="order-header">
                        <strong>${order.orderId || 'Order'}</strong>
                        <span class="order-total">₹${order.total.toFixed(2)}</span>
                    </div>
                    <div class="order-details">
                        <p>Placed: ${orderDateStr} &bull; ${order.items} items</p>
                        <p class="delivery-highlight">Expected Delivery: <strong>${deliveryStr}</strong></p>
                    </div>
                    <div class="order-tracker">
                        <div class="track-step ${order.status === 'Processing' || order.status === 'Shipped' || order.status === 'Delivered' ? 'active' : ''}">Processing</div>
                        <div class="track-step ${order.status === 'Shipped' || order.status === 'Delivered' ? 'active' : ''}">Shipped</div>
                        <div class="track-step ${order.status === 'Delivered' ? 'active' : ''}">Delivered</div>
                    </div>
                `;
                orderHistoryListPage.appendChild(div);
            });
        }
    } catch (err) {
        orderHistoryListPage.innerHTML = '<p>Error loading orders.</p>';
        console.error(err);
    }

    document.getElementById('logout-btn-page').addEventListener('click', async () => {
        await signOut(auth);
        showToast('Logged out');
        setTimeout(() => window.location.href = 'login.html', 1000);
    });
}

// Toast System
let toastContainer;
function createToastContainer() {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Start app
document.addEventListener('DOMContentLoaded', init);
