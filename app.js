/* ==========================================================================
   THE SAFFRON TABLE - INTERACTIVE SCRIPTING
   ========================================================================== */

// --- 1. Food Menu Database ---
const FOOD_MENU = [
    // STARTERS
    {
        id: "s1",
        name: "Truffle Mushroom Arancini",
        category: "starters",
        price: 180,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=500",
        description: "Crispy fried Italian risotto balls stuffed with wild button mushrooms, fresh mozzarella, and a drizzle of rich white truffle oil.",
        ingredients: "Arborio Rice, Button Mushroom, Mozzarella, Truffle Oil, Panko Breadcrumbs"
    },
    {
        id: "s2",
        name: "Tandoori Broccoli Florets",
        category: "starters",
        price: 160,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500",
        description: "Crisp broccoli crowns marinated in rich saffron, hung curd, mustard oil, and ground aromatic spices, char-grilled to smoky perfection.",
        ingredients: "Broccoli, Hung Curd, Mustard Oil, Kashmiri Chili, Saffron Yogurt"
    },
    {
        id: "s3",
        name: "Golden Crispy Prawns",
        category: "starters",
        price: 290,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=500",
        description: "Jumbo ocean prawns dipped in tempura batter and fried till golden brown. Served alongside our house-special red chili garlic dip.",
        ingredients: "Tiger Prawns, Cornflour, Egg White, Red Chili, Scallions"
    },

    // MAIN COURSE
    {
        id: "m1",
        name: "Paneer Butter Masala",
        category: "main-course",
        price: 220,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=500",
        description: "Soft cubes of fresh cottage cheese simmered in a rich, creamy, and mildly sweet tomato-cashew nut gravy with premium butter.",
        ingredients: "Cottage Cheese, Fresh Cream, Cashews, Tomatoes, Kasuri Methi"
    },
    {
        id: "m2",
        name: "Slow-Cooked Dal Makhani",
        category: "main-course",
        price: 190,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=500",
        description: "Black lentils and red kidney beans simmered overnight on slow charcoal heat, whipped with white butter, fresh cream, and vine-ripened tomatoes.",
        ingredients: "Urad Dal, Rajma, Fresh Cream, Ginger-Garlic Paste, White Butter"
    },
    {
        id: "m3",
        name: "Mutton Rogan Josh",
        category: "main-course",
        price: 320,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1547825407-2d060104b7f8?q=80&w=500",
        description: "A signature Kashmiri specialty of slow-braised lamb chunks cooked in gravy flavored with aromatic fennel seeds, ginger, and Kashmiri red chili.",
        ingredients: "Tender Mutton, Kashmiri Chili, Fennel Seed Powder, Mustard Oil, Curd"
    },

    // INDIAN REGIONAL
    {
        id: "r1",
        name: "Aromatic Chicken Biryani",
        category: "regional",
        price: 250,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=500",
        description: "Fragrant, long-grain basmati rice layered with succulent chicken pieces, pure saffron, and caramelized onions, slow-cooked in a sealed clay pot.",
        ingredients: "Basmati Rice, Chicken, Saffron, Caramelized Onions, Rose Water"
    },
    {
        id: "r2",
        name: "Ghee Roast Masala Dosa",
        category: "regional",
        price: 120,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=500",
        description: "Thin, crispy golden crepe made from fermented rice-lentil batter, smeared with premium clarified butter, filled with spiced mashed potatoes.",
        ingredients: "Rice Batter, Pure Ghee, Potatoes, Curry Leaves, Mustard Seeds"
    },
    {
        id: "r3",
        name: "Kanchipuram Idli Platter",
        category: "regional",
        price: 90,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=500",
        description: "Traditional spiced steamed rice cakes, seasoned with black pepper, dry ginger, and cumin. Served with fresh coconut and red tomato chutneys.",
        ingredients: "Rice Flour, Black Gram, Peppercorn, Cumin, Dry Ginger, Ghee"
    },
    {
        id: "r4",
        name: "Classic Butter Chicken",
        category: "regional",
        price: 260,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=500",
        description: "Roasted tandoori chicken shreds folded into a velvety, creamy, buttery gravy loaded with sweet tomatoes and mild spices.",
        ingredients: "Tandoori Chicken, Tomato Puree, Honey, Fresh Butter, Fenugreek Leaves"
    },

    // CONTINENTAL
    {
        id: "c1",
        name: "Rosemary Grilled Chicken",
        category: "continental",
        price: 280,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=500",
        description: "Tender chicken breast marinated in fresh rosemary, lemon zest, and olive oil. Served with cream-whipped garlic mash and glazed vegetables.",
        ingredients: "Chicken Breast, Rosemary, Lemon Zest, Mashed Potato, Zucchini"
    },
    {
        id: "c2",
        name: "Spinach & Ricotta Ravioli",
        category: "continental",
        price: 240,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=500",
        description: "Handmade durum wheat pasta pockets filled with sauteed spinach and creamy ricotta cheese, tossed in a fragrant parmesan-sage butter sauce.",
        ingredients: "Durum Wheat, Spinach, Ricotta Cheese, Parmesan, Sage Butter"
    },

    // FAST FOOD
    {
        id: "f1",
        name: "Gourmet Truffle Burger",
        category: "fast-food",
        price: 180,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500",
        description: "Savory plant-based gourmet patty topped with melted white cheddar, sautéed portobello mushrooms, and a luxurious black truffle aioli inside a toasted brioche.",
        ingredients: "Gourmet Patty, Aged Cheddar, Portobello Mushroom, Truffle Aioli, Brioche Bun"
    },
    {
        id: "f2",
        name: "Loaded Avocado Sourdough",
        category: "fast-food",
        price: 150,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=500",
        description: "Freshly sliced sourdough crust toasted and topped with lime-infused avocado mash, roasted cherry tomatoes, feta cheese crumble, and toasted pumpkin seeds.",
        ingredients: "Sourdough Bread, Avocado, Feta Cheese, Cherry Tomatoes, Pumpkin Seeds"
    },

    // DESSERTS
    {
        id: "d1",
        name: "Saffron Elaneer Payasam",
        category: "desserts",
        price: 140,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=500",
        description: "A delicate South Indian milk pudding made with tender coconut pulp, coconut milk, cardamoms, and premium Kashmiri saffron strands.",
        ingredients: "Tender Coconut, Saffron, Coconut Milk, Condensed Milk, Cashews"
    },
    {
        id: "d2",
        name: "Deconstructed Shahi Tukda",
        category: "desserts",
        price: 160,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=500",
        description: "Traditional ghee-fried bread triangles soaked in fragrant sugar syrup, layered with thick condensed milk (rabri) and decorated with real silver leaf.",
        ingredients: "White Bread, Rabri, Cardamom Syrup, Almond Slivers, Pistachios"
    },
    {
        id: "d3",
        name: "Warm Chocolate Lava Cake",
        category: "desserts",
        price: 150,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=500",
        description: "Indulgent dark chocolate cake baked with a liquid chocolate core. Served warm alongside a scoop of premium French vanilla gelato.",
        ingredients: "Belgian Chocolate, Butter, Egg Yolks, Flour, French Vanilla Gelato"
    },

    // BEVERAGES
    {
        id: "b1",
        name: "Mango Mint Lassi",
        category: "beverages",
        price: 80,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=500",
        description: "Creamy traditional yogurt drink blended with sweet Alphonso mango pulp, cardamom, and fresh crushed mint leaves.",
        ingredients: "Yogurt, Alphonso Mango, Mint, Cardamom Powder, Honey"
    },
    {
        id: "b2",
        name: "Cold Brew Coffee",
        category: "beverages",
        price: 90,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=500",
        description: "Organic single-origin arabica coffee beans slow-steeped in cold water for 18 hours, served over crystal clear ice spheres.",
        ingredients: "Single-origin Arabica Coffee, Crystal Water, Ice Spheres"
    },
    {
        id: "b3",
        name: "Hibiscus Rose Iced Tea",
        category: "beverages",
        price: 70,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=500",
        description: "A vibrant crimson iced tea made from organic dried hibiscus flowers, red rose petals, fresh lemon juice, and stevia leaves.",
        ingredients: "Dried Hibiscus, Rose Petals, Fresh Lemon, Mint Sprig, Honey"
    }
];

// --- 2. Customer Reviews Database ---
let PATRON_REVIEWS = [
    {
        name: "Aarav Krishnan",
        rating: 5,
        comment: "The Saffron Table offers an unparalleled dining experience! The Chicken Biryani was aromatic and cooked to perfection, and the ambiance on the outdoor terrace with warm fairy lights made our anniversary dinner absolutely unforgettable. The staff is polite and attentive.",
        date: "2026-06-18"
    },
    {
        name: "Priya Sharma",
        rating: 5,
        comment: "Truffle Mushroom Arancini is to die for! I love the fusion of Continental and Indian options. The Paneer Butter Masala has that authentic rich texture without being overly sweet. Easily the best fine dining spot in Chennai.",
        date: "2026-06-20"
    },
    {
        name: "David Miller",
        rating: 4,
        comment: "Excellent food taste. The Rosemary Grilled Chicken was cooked nicely and the mash was extremely creamy. The only minor wait was for our table seating as it was a busy Saturday night, so I definitely recommend reserving online beforehand.",
        date: "2026-06-22"
    }
];

// --- 3. App State Variables ---
let CART_STATE = []; // Elements: { id, qty }
let ACTIVE_COUPON = null; // Stores { code, rate: 0.20 }
const VALID_COUPONS = {
    "SAFFRON20": 0.20
};

// Review Slider Index
let currentReviewIndex = 0;

// --- 4. DOM Initialization ---
document.addEventListener("DOMContentLoaded", () => {
    // Scroll Effects
    initScrollHeader();
    initScrollToTop();
    initScrollReveal();

    // Responsive Mobile Menu
    initMobileMenu();

    // Menu Dynamic Load & Event Listeners
    renderFoodMenu(FOOD_MENU);
    initMenuControls();

    // Cart Sidebar Event Listeners
    initCartDrawer();

    // Table Reservation Submission Handler
    initReservationSystem();

    // Reviews System
    renderReviews();
    initReviewsForm();

    // Initialize Default Date to Tomorrow on Booking Form
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateInput = document.getElementById("bookDate");
    if (dateInput) {
        dateInput.min = new Date().toISOString().split("T")[0];
        dateInput.value = tomorrow.toISOString().split("T")[0];
    }
});

// --- 5. Navigation & Scroll Effects ---
function initScrollHeader() {
    const header = document.querySelector(".main-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
        
        // Active Link Highlighting on Scroll
        highlightActiveSection();
    });
}

function highlightActiveSection() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");
    let currentId = "home";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            currentId = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentId}`) {
            link.classList.add("active");
        }
    });
}

function initScrollToTop() {
    const scrollBtn = document.getElementById("scrollTopBtn");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            scrollBtn.classList.add("active");
        } else {
            scrollBtn.classList.remove("active");
        }
    });

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

function initScrollReveal() {
    // Trigger scroll-reveals as elements scroll into viewport
    const revealElements = document.querySelectorAll(".scroll-reveal");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
}

// --- 6. Mobile Toggle Navigation ---
function initMobileMenu() {
    const hamburger = document.getElementById("hamburgerMenu");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });
}

// --- 7. Menu UI Operations ---
function renderFoodMenu(items) {
    const grid = document.getElementById("menuGrid");
    grid.innerHTML = "";

    if (items.length === 0) {
        grid.innerHTML = `
            <div class="menu-loading">
                <p style="color: var(--clr-text-muted);">No gourmet creations found matching your query.</p>
                <button class="btn btn-outline btn-sm" style="margin-top: 15px;" onclick="resetMenuFilter()">Show All Dishes</button>
            </div>
        `;
        return;
    }

    items.forEach(item => {
        const foodCard = document.createElement("div");
        foodCard.className = "food-card";
        foodCard.innerHTML = `
            <div class="food-img-container">
                <span class="category-tag">${item.category.replace("-", " ")}</span>
                <div class="rating-badge"><span>&#9733;</span> ${item.rating.toFixed(1)}</div>
                <img src="${item.image}" alt="${item.name}" class="food-img" loading="lazy">
            </div>
            <div class="food-info">
                <div class="food-header">
                    <h3 class="food-name">${item.name}</h3>
                    <span class="food-price">₹${item.price}</span>
                </div>
                <p class="food-desc">${item.description}</p>
                <p class="food-ingredients"><strong>Ingredients:</strong> ${item.ingredients}</p>
                <button class="add-cart-btn" onclick="addToCart('${item.id}')">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    Add to Basket
                </button>
            </div>
        `;
        grid.appendChild(foodCard);
    });
}

function initMenuControls() {
    const searchInput = document.getElementById("menuSearch");
    const tabButtons = document.querySelectorAll(".tab-btn");

    // Search input keyup
    searchInput.addEventListener("keyup", () => {
        filterMenu();
    });

    // Category Tabs click
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            filterMenu();
        });
    });
}

function filterMenu() {
    const searchInput = document.getElementById("menuSearch");
    const activeTab = document.querySelector(".tab-btn.active");
    
    const query = searchInput.value.toLowerCase().trim();
    const category = activeTab.getAttribute("data-category");

    const filtered = FOOD_MENU.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(query) || 
                              item.description.toLowerCase().includes(query) ||
                              item.ingredients.toLowerCase().includes(query);
                              
        const matchesCategory = (category === "all") || (item.category === category);
        
        return matchesSearch && matchesCategory;
    });

    renderFoodMenu(filtered);
}

function resetMenuFilter() {
    document.getElementById("menuSearch").value = "";
    const tabs = document.querySelectorAll(".tab-btn");
    tabs.forEach(t => t.classList.remove("active"));
    tabs[0].classList.add("active"); // All dishes tab
    renderFoodMenu(FOOD_MENU);
}

// --- 8. Shopping Cart System ---
function initCartDrawer() {
    const cartTrigger = document.getElementById("cartTrigger");
    const cartClose = document.getElementById("cartClose");
    const cartOverlay = document.getElementById("cartOverlay");
    const cartDrawer = document.getElementById("cartDrawer");
    const startShoppingBtn = document.getElementById("cartStartShopping");
    const applyCouponBtn = document.getElementById("applyCouponBtn");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const checkoutModalClose = document.getElementById("checkoutModalClose");
    const closeCheckoutSuccessBtn = document.getElementById("closeCheckoutSuccessBtn");

    // Toggle drawers
    const openCart = () => {
        cartDrawer.classList.add("active");
        cartOverlay.classList.add("active");
    };

    const closeCart = () => {
        cartDrawer.classList.remove("active");
        cartOverlay.classList.remove("active");
    };

    cartTrigger.addEventListener("click", openCart);
    cartClose.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);
    startShoppingBtn.addEventListener("click", closeCart);

    // Apply Coupon Code
    applyCouponBtn.addEventListener("click", () => {
        const input = document.getElementById("couponInput").value.toUpperCase().trim();
        const alertBox = document.getElementById("couponAlert");

        if (VALID_COUPONS[input]) {
            ACTIVE_COUPON = {
                code: input,
                rate: VALID_COUPONS[input]
            };
            alertBox.textContent = `Coupon ${input} applied! 20% discount subtracted.`;
            alertBox.className = "coupon-alert success";
            updateCartUI();
        } else {
            ACTIVE_COUPON = null;
            alertBox.textContent = "Invalid coupon code. Try 'SAFFRON20'.";
            alertBox.className = "coupon-alert error";
            updateCartUI();
        }
    });

    // Checkout Order Submission
    checkoutBtn.addEventListener("click", () => {
        if (CART_STATE.length === 0) return;
        
        // Show success checkout modal
        const overlay = document.getElementById("checkoutModalOverlay");
        const receipt = document.getElementById("orderReceipt");
        const orderNum = "SFT-" + Math.floor(100000 + Math.random() * 900000);
        
        let subtotal = 0;
        let itemLines = "";
        
        CART_STATE.forEach(cartItem => {
            const item = FOOD_MENU.find(f => f.id === cartItem.id);
            const lineTotal = item.price * cartItem.qty;
            subtotal += lineTotal;
            itemLines += `
                <div class="receipt-line">
                    <span>${item.name} (x${cartItem.qty})</span>
                    <strong>₹${lineTotal}</strong>
                </div>
            `;
        });

        let discount = 0;
        if (ACTIVE_COUPON) {
            discount = Math.round(subtotal * ACTIVE_COUPON.rate);
        }
        let total = subtotal - discount;

        receipt.innerHTML = `
            <div class="receipt-line">
                <span>Order Reference:</span>
                <strong>${orderNum}</strong>
            </div>
            <div class="receipt-line" style="border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 10px; padding-bottom: 8px;">
                <span>Delivery Address:</span>
                <strong>Table Seating / Home Delivery</strong>
            </div>
            ${itemLines}
            <div class="receipt-line" style="border-top: 1px dashed rgba(205, 164, 94, 0.3); padding-top: 8px; margin-top: 8px;">
                <span>Subtotal:</span>
                <span>₹${subtotal}</span>
            </div>
            ${discount > 0 ? `
            <div class="receipt-line" style="color: var(--clr-green);">
                <span>Discount (${ACTIVE_COUPON.code}):</span>
                <span>-₹${discount}</span>
            </div>` : ""}
            <div class="receipt-line" style="font-size: 1rem; color: var(--clr-gold); font-weight: 600;">
                <span>Paid Grand Total:</span>
                <span>₹${total}</span>
            </div>
        `;

        // Clear cart
        CART_STATE = [];
        ACTIVE_COUPON = null;
        document.getElementById("couponInput").value = "";
        document.getElementById("couponAlert").className = "coupon-alert";
        document.getElementById("couponAlert").textContent = "";
        
        updateCartUI();
        closeCart();
        
        overlay.classList.add("active");
    });

    // Close Checkout Modal
    const closeCheckoutModal = () => {
        document.getElementById("checkoutModalOverlay").classList.remove("active");
    };
    checkoutModalClose.addEventListener("click", closeCheckoutModal);
    closeCheckoutSuccessBtn.addEventListener("click", closeCheckoutModal);
}

function addToCart(foodId) {
    const item = FOOD_MENU.find(f => f.id === foodId);
    if (!item) return;

    const existing = CART_STATE.find(c => c.id === foodId);
    if (existing) {
        existing.qty += 1;
    } else {
        CART_STATE.push({ id: foodId, qty: 1 });
    }

    updateCartUI();
    
    // Auto-open cart drawer to show items added
    document.getElementById("cartDrawer").classList.add("active");
    document.getElementById("cartOverlay").classList.add("active");
}

function changeQty(foodId, change) {
    const cartItem = CART_STATE.find(c => c.id === foodId);
    if (!cartItem) return;

    cartItem.qty += change;
    if (cartItem.qty <= 0) {
        removeFromCart(foodId);
    } else {
        updateCartUI();
    }
}

function removeFromCart(foodId) {
    CART_STATE = CART_STATE.filter(c => c.id !== foodId);
    updateCartUI();
}

function updateCartUI() {
    const badge = document.getElementById("cartBadge");
    const container = document.getElementById("cartItemsContainer");
    const footer = document.getElementById("cartDrawerFooter");
    
    // Count Badge
    const totalItemsCount = CART_STATE.reduce((acc, item) => acc + item.qty, 0);
    badge.textContent = totalItemsCount;

    if (CART_STATE.length === 0) {
        // Show empty screen
        container.innerHTML = `
            <div class="empty-cart-msg">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <p>Your culinary basket is empty.</p>
                <a href="#menu" class="btn btn-gold btn-sm" id="cartStartShopping" onclick="document.getElementById('cartClose').click()">Start Adding Dishes</a>
            </div>
        `;
        footer.style.display = "none";
        return;
    }

    footer.style.display = "block";
    container.innerHTML = "";

    let subtotal = 0;

    CART_STATE.forEach(cartItem => {
        const item = FOOD_MENU.find(f => f.id === cartItem.id);
        const itemTotal = item.price * cartItem.qty;
        subtotal += itemTotal;

        const cartItemEl = document.createElement("div");
        cartItemEl.className = "cart-item";
        cartItemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <div class="cart-item-price">₹${item.price} &times; ${cartItem.qty} = ₹${itemTotal}</div>
                <div class="cart-item-controls">
                    <div class="quantity-btns">
                        <button onclick="changeQty('${item.id}', -1)" aria-label="Decrease quantity">-</button>
                        <span class="quantity-count">${cartItem.qty}</span>
                        <button onclick="changeQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
                    </div>
                    <button class="remove-item-btn" onclick="removeFromCart('${item.id}')">Remove</button>
                </div>
            </div>
        `;
        container.appendChild(cartItemEl);
    });

    // Summary calculations
    let discount = 0;
    const discountLine = document.getElementById("discountLine");
    const subtotalEl = document.getElementById("cartSubtotal");
    const discountNameEl = document.getElementById("discountName");
    const discountEl = document.getElementById("cartDiscount");
    const grandTotalEl = document.getElementById("cartGrandTotal");

    subtotalEl.textContent = `₹${subtotal}`;
    
    if (ACTIVE_COUPON) {
        discount = Math.round(subtotal * ACTIVE_COUPON.rate);
        discountLine.style.display = "flex";
        discountNameEl.textContent = ACTIVE_COUPON.code;
        discountEl.textContent = `-₹${discount}`;
    } else {
        discountLine.style.display = "none";
    }

    grandTotalEl.textContent = `₹${subtotal - discount}`;
}

// Global Promo code copying helper
function copyPromoCode(code) {
    navigator.clipboard.writeText(code).then(() => {
        alert(`Promo Code ${code} copied to clipboard! Paste it inside the cart checkout panel.`);
    }).catch(err => {
        alert(`Use coupon code: ${code}`);
    });
}

// --- 9. Table Reservation System ---
function initReservationSystem() {
    const form = document.getElementById("tableBookingForm");
    const modalOverlay = document.getElementById("bookingModalOverlay");
    const modalClose = document.getElementById("bookingModalClose");
    const closeBookingSuccessBtn = document.getElementById("closeBookingSuccessBtn");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Retrieve field values
        const name = document.getElementById("bookName").value.trim();
        const phone = document.getElementById("bookPhone").value.trim();
        const email = document.getElementById("bookEmail").value.trim();
        const guests = document.getElementById("bookGuests").value;
        const date = document.getElementById("bookDate").value;
        const time = document.getElementById("bookTime").value;
        const seating = document.getElementById("bookPreference").value;
        const notes = document.getElementById("bookMessage").value.trim();

        // Form Validation (Simple)
        if (phone.length < 10 || isNaN(phone)) {
            alert("Please enter a valid 10-digit mobile phone number.");
            return;
        }

        const ticketNumber = "SFT-RES-" + Math.floor(1000 + Math.random() * 9000);
        const receipt = document.getElementById("bookingReceipt");

        // Format Date to friendly string
        const formattedDate = new Date(date).toLocaleDateString("en-US", {
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric'
        });

        receipt.innerHTML = `
            <div class="receipt-line">
                <span>Reservation ID:</span>
                <strong>${ticketNumber}</strong>
            </div>
            <div class="receipt-line">
                <span>Guest Name:</span>
                <strong>${name}</strong>
            </div>
            <div class="receipt-line">
                <span>Party Size:</span>
                <strong>${guests} ${guests === '1' ? 'Guest' : 'Guests'}</strong>
            </div>
            <div class="receipt-line">
                <span>Dining Date:</span>
                <strong>${formattedDate}</strong>
            </div>
            <div class="receipt-line">
                <span>Time Slot:</span>
                <strong>${time}</strong>
            </div>
            <div class="receipt-line">
                <span>Seating Area:</span>
                <strong>${seating}</strong>
            </div>
            ${notes ? `
            <div class="receipt-line">
                <span>Notes:</span>
                <span style="font-style: italic; font-size: 0.75rem;">"${notes}"</span>
            </div>` : ""}
        `;

        // Open Success modal
        modalOverlay.classList.add("active");
        form.reset();
        
        // Restore tomorrow's date
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        document.getElementById("bookDate").value = tomorrow.toISOString().split("T")[0];
    });

    const closeModal = () => {
        modalOverlay.classList.remove("active");
    };
    modalClose.addEventListener("click", closeModal);
    closeBookingSuccessBtn.addEventListener("click", closeModal);
}

// --- 10. Patron Testimonials System ---
function renderReviews() {
    const container = document.getElementById("reviewsCarousel");
    container.innerHTML = "";

    PATRON_REVIEWS.forEach(review => {
        const slide = document.createElement("div");
        slide.className = "review-slide";
        
        let stars = "";
        for(let i = 0; i < 5; i++) {
            stars += (i < review.rating) ? "&#9733;" : "&#9734;";
        }

        const dateObj = new Date(review.date);
        const formattedDate = dateObj.toLocaleDateString("en-US", {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        slide.innerHTML = `
            <div class="review-card">
                <div class="review-stars">${stars}</div>
                <p class="review-comment">${review.comment}</p>
                <div class="reviewer-meta">
                    <span class="reviewer-name">${review.name}</span>
                    <span class="review-date">${formattedDate}</span>
                </div>
            </div>
        `;
        container.appendChild(slide);
    });

    // Reset carousel transform
    container.style.transform = `translateX(-${currentReviewIndex * 100}%)`;
}

function initReviewsForm() {
    const prevBtn = document.getElementById("prevReview");
    const nextBtn = document.getElementById("nextReview");
    const starsInput = document.querySelectorAll("#ratingStarsInput span");
    const ratingVal = document.getElementById("reviewRatingVal");
    const form = document.getElementById("addReviewForm");

    // Carousel Navigation
    prevBtn.addEventListener("click", () => {
        if (currentReviewIndex > 0) {
            currentReviewIndex--;
        } else {
            currentReviewIndex = PATRON_REVIEWS.length - 1; // loop
        }
        updateReviewPosition();
    });

    nextBtn.addEventListener("click", () => {
        if (currentReviewIndex < PATRON_REVIEWS.length - 1) {
            currentReviewIndex++;
        } else {
            currentReviewIndex = 0; // loop
        }
        updateReviewPosition();
    });

    // Star Rating click triggers
    starsInput.forEach(star => {
        star.addEventListener("click", () => {
            const val = parseInt(star.getAttribute("data-val"));
            ratingVal.value = val;
            
            starsInput.forEach(s => {
                const sVal = parseInt(s.getAttribute("data-val"));
                if (sVal <= val) {
                    s.classList.add("active");
                } else {
                    s.classList.remove("active");
                }
            });
        });
    });

    // Form Submission
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("reviewerName").value.trim();
        const comment = document.getElementById("reviewText").value.trim();
        const stars = parseInt(ratingVal.value);
        const today = new Date().toISOString().split("T")[0];

        // Insert new review at beginning
        PATRON_REVIEWS.unshift({
            name: name,
            rating: stars,
            comment: comment,
            date: today
        });

        // Reset form inputs & rating active states
        form.reset();
        ratingVal.value = 5;
        starsInput.forEach(s => s.classList.add("active")); // reset to 5 stars

        currentReviewIndex = 0; // Point carousel to the brand new review
        renderReviews();
        
        alert("Thank you for sharing your experience! Your review has been added to our public ledger.");
    });
}

function updateReviewPosition() {
    const container = document.getElementById("reviewsCarousel");
    container.style.transform = `translateX(-${currentReviewIndex * 100}%)`;
}

// --- 11. Lightbox Gallery Display ---
function openLightbox(imgSrc, captionText) {
    if (!imgSrc) return;
    const overlay = document.getElementById("lightboxOverlay");
    const img = document.getElementById("lightboxImg");
    const caption = document.getElementById("lightboxCaption");

    img.src = imgSrc;
    caption.textContent = captionText;
    overlay.classList.add("active");
}

function closeLightbox(e) {
    const overlay = document.getElementById("lightboxOverlay");
    overlay.classList.remove("active");
}
