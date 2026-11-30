/**
 * Food Forward - Dynamic & Interactive JavaScript
 * Includes: Navigation, LocalStorage Data Management, Live Feed, 
 * Mess & Food Court Donating Engine, Claim Engine, Toast Notifications,
 * Animated Counters, and Random Contact Helpers.
 */

// Initial Seed Data with Mess and Food Court donations
const DEFAULT_DONATIONS = [
    {
        id: "ff-101",
        sourceType: "mess",
        sourceName: "Hostel 3 Central Dining Mess",
        contactPerson: "Ramesh Kumar (Mess Warden)",
        contactPhone: "+91 98450 12384",
        foodTitle: "Fresh Steamed Rice, Dal Tadka & Paneer Sabzi",
        category: "Cooked Meals",
        servings: "75 Plates (~22 kg)",
        diet: "Pure Veg",
        location: "Block 3, University North Campus",
        prepTime: "1 hour ago",
        expiryHours: 4,
        storageCondition: "Stored in Insulated Stainless Steel Containers",
        status: "available",
        isUrgent: true,
        notes: "Surplus from hostel dinner. Freshly prepared, covered, ready for immediate pickup."
    },
    {
        id: "ff-102",
        sourceType: "foodcourt",
        sourceName: "City Centre Food Court (Spicy Bowl Stall)",
        contactPerson: "Anita Verma (Food Court Lead)",
        contactPhone: "+91 97654 89210",
        foodTitle: "45 Packed Veg & Paneer Biryani Meal Boxes",
        category: "Packed Meals",
        servings: "45 Boxes",
        diet: "Pure Veg",
        location: "Level 3 Food Court, City Centre Mall",
        prepTime: "45 mins ago",
        expiryHours: 5,
        storageCondition: "Individually packed in eco-friendly meal boxes",
        status: "available",
        isUrgent: false,
        notes: "Surplus closing stock from evening rush. Utmost hygiene maintained."
    },
    {
        id: "ff-103",
        sourceType: "mess",
        sourceName: "Engineering Campus East Mess",
        contactPerson: "Mohit Rao (Catering Head)",
        contactPhone: "+91 94421 78905",
        foodTitle: "120 Fresh Rotis & Mixed Vegetable Korma",
        category: "Breads & Curries",
        servings: "60 Servings",
        diet: "Pure Veg",
        location: "East Wing Dining Complex, Tech Campus",
        prepTime: "2 hours ago",
        expiryHours: 3,
        storageCondition: "Insulated hot casserole cases",
        status: "available",
        isUrgent: true,
        notes: "Hot and ready. Requires pickup vehicle within 90 minutes."
    },
    {
        id: "ff-104",
        sourceType: "foodcourt",
        sourceName: "Metro Walk Food Plaza (Crust & Wrap)",
        contactPerson: "Kavita Nair (Store Manager)",
        contactPhone: "+91 91234 56789",
        foodTitle: "30 Submarine Sandwiches & Grilled Wraps",
        category: "Snacks & Fast Food",
        servings: "30 Servings",
        diet: "Veg / Egg Options",
        location: "Shop 14, Metro Walk Station Concourse",
        prepTime: "1.5 hours ago",
        expiryHours: 6,
        storageCondition: "Chilled display packaging",
        status: "claimed",
        claimedBy: "Asha Hope Foundation (Van #04)",
        isUrgent: false,
        notes: "Claimed and picked up for shelter distribution."
    },
    {
        id: "ff-105",
        sourceType: "mess",
        sourceName: "Girls Hostel Annexe Dining Hall",
        contactPerson: "Dr. Sunita Sen (Hostel Secretary)",
        contactPhone: "+91 98765 43210",
        foodTitle: "Piping Hot Khichdi, Gujarati Kadhi & Kheer",
        category: "Comfort Meals",
        servings: "85 Plates (~28 kg)",
        diet: "Pure Veg & Jain Friendly",
        location: "Annexe Campus, Gate 4",
        prepTime: "30 mins ago",
        expiryHours: 5,
        storageCondition: "Large thermal containers",
        status: "available",
        isUrgent: false,
        notes: "Nutritious and light dinner surplus. Utensils can be returned tomorrow."
    },
    {
        id: "ff-106",
        sourceType: "foodcourt",
        sourceName: "Tech Park Mega Cafeteria (Stall 5)",
        contactPerson: "Rajesh Pillai (Operations)",
        contactPhone: "+91 99887 76655",
        foodTitle: "50 South Indian Thali Boxes (Rice, Sambar, Poriyal)",
        category: "Packed Meals",
        servings: "50 Boxes",
        diet: "Pure Veg",
        location: "Tower B Food Pavilion, Global Tech Park",
        prepTime: "1 hour ago",
        expiryHours: 4,
        storageCondition: "Foil sealed meal trays",
        status: "available",
        isUrgent: true,
        notes: "Corporate cafeteria afternoon surplus. Safe, clean, and nutritious."
    }
];

// Initialize Storage
function getStoredDonations() {
    const data = localStorage.getItem("food_forward_donations");
    if (!data) {
        localStorage.setItem("food_forward_donations", JSON.stringify(DEFAULT_DONATIONS));
        return DEFAULT_DONATIONS;
    }
    try {
        return JSON.parse(data);
    } catch (e) {
        console.error("Error parsing donations from localStorage", e);
        return DEFAULT_DONATIONS;
    }
}

function saveDonations(donations) {
    localStorage.setItem("food_forward_donations", JSON.stringify(donations));
}

// Toast Notifications
function showToast(message, type = "success") {
    let container = document.querySelector(".toast-container");
    if (!container) {
        container = document.createElement("div");
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    const icon = type === "success" ? "fa-circle-check" : "fa-circle-info";
    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <div class="toast-message">${message}</div>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.classList.add("show"), 10);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// Random Contact Generator helper for Quick Demo
function generateRandomContact() {
    const names = [
        "Suresh Nair (Mess Head)", 
        "Pooja Deshmukh (Hostel Rep)", 
        "Arun Sharma (Cafeteria In-Charge)", 
        "Deepak Patel (Food Court Manager)",
        "Meenakshi Sundaram (Dining Supervisor)"
    ];
    const phones = [
        "+91 98450 12384",
        "+91 97654 89210",
        "+91 94421 78905",
        "+91 98765 43210",
        "+91 91234 56789",
        "+91 99887 76655",
        "+91 93120 44556"
    ];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomPhone = phones[Math.floor(Math.random() * phones.length)];
    return { name: randomName, phone: randomPhone };
}

// Render Donation Cards in Grid
function renderDonationsGrid(filter = "all", searchTerm = "") {
    const grid = document.getElementById("donations-grid");
    if (!grid) return;

    const donations = getStoredDonations();
    const term = searchTerm.toLowerCase().trim();

    const filtered = donations.filter(item => {
        const matchesFilter = 
            filter === "all" ? true :
            filter === "mess" ? item.sourceType === "mess" :
            filter === "foodcourt" ? item.sourceType === "foodcourt" :
            filter === "urgent" ? item.isUrgent && item.status === "available" :
            filter === "available" ? item.status === "available" :
            filter === "claimed" ? item.status === "claimed" : true;

        const matchesSearch = term === "" || 
            item.foodTitle.toLowerCase().includes(term) ||
            item.sourceName.toLowerCase().includes(term) ||
            item.location.toLowerCase().includes(term) ||
            item.diet.toLowerCase().includes(term) ||
            item.category.toLowerCase().includes(term);

        return matchesFilter && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: var(--bg-card); border-radius: var(--radius-lg); border: 1px dashed var(--border-light);">
                <i class="fas fa-utensils" style="font-size: 3rem; color: var(--text-sub); margin-bottom: 16px;"></i>
                <h3 style="color: #fff; margin-bottom: 8px;">No matching donations found</h3>
                <p style="color: var(--text-muted); margin-bottom: 20px;">Try adjusting your search terms or filter criteria.</p>
                <button class="button" onclick="resetFilters()">View All Donations</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(item => {
        const isMess = item.sourceType === "mess";
        const iconClass = isMess ? "icon-mess" : "icon-foodcourt";
        const iconFa = isMess ? "fa-utensils" : "fa-store";
        const sourceLabel = isMess ? "Campus/Hostel Mess" : "Food Court Vendor";
        const statusBadgeClass = item.status === "claimed" ? "status-claimed" : (item.isUrgent ? "status-urgent" : "status-available");
        const statusText = item.status === "claimed" ? "Claimed" : (item.isUrgent ? "Urgent Pickup" : "Available");

        return `
            <div class="donation-card" data-id="${item.id}">
                <div class="donation-card-header">
                    <div class="donation-source">
                        <div class="source-icon ${iconClass}">
                            <i class="fas ${iconFa}"></i>
                        </div>
                        <div class="source-details">
                            <h4>${escapeHtml(item.sourceName)}</h4>
                            <span>${sourceLabel}</span>
                        </div>
                    </div>
                    <span class="status-badge ${statusBadgeClass}">${statusText}</span>
                </div>

                <h3 class="food-title">${escapeHtml(item.foodTitle)}</h3>
                <p class="food-desc">${escapeHtml(item.notes || "Surplus food ready for collection.")}</p>

                <div class="donation-meta-grid">
                    <div class="meta-item">
                        <i class="fas fa-box"></i>
                        <span><strong>Qty:</strong> ${escapeHtml(item.servings)}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-leaf"></i>
                        <span><strong>Diet:</strong> ${escapeHtml(item.diet)}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${escapeHtml(item.location)}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-clock"></i>
                        <span>${escapeHtml(item.prepTime)}</span>
                    </div>
                </div>

                <div class="freshness-indicator">
                    <div class="freshness-header">
                        <span>Safe Window</span>
                        <span>Fresh for ~${item.expiryHours || 4}h</span>
                    </div>
                    <div class="freshness-bar">
                        <div class="freshness-fill" style="width: ${item.status === 'claimed' ? '0%' : (item.isUrgent ? '35%' : '80%')};"></div>
                    </div>
                </div>

                <div class="donation-card-footer">
                    <a href="tel:${item.contactPhone}" class="contact-pill" title="Direct Line">
                        <i class="fas fa-phone-alt"></i> ${escapeHtml(item.contactPhone)}
                    </a>
                    ${item.status === "available" ? `
                        <button class="claim-btn" onclick="openClaimModal('${item.id}')">
                            <i class="fas fa-hand-holding-heart"></i> Claim Food
                        </button>
                    ` : `
                        <button class="claim-btn" disabled>
                            <i class="fas fa-check-circle"></i> Claimed
                        </button>
                    `}
                </div>
            </div>
        `;
    }).join("");
}

function escapeHtml(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function resetFilters() {
    const searchInput = document.getElementById("search-donations");
    if (searchInput) searchInput.value = "";
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (allBtn) allBtn.classList.add("active");
    renderDonationsGrid("all", "");
}

// Global modal handling
let activeClaimId = null;

function openClaimModal(id) {
    activeClaimId = id;
    const modal = document.getElementById("claim-modal");
    if (!modal) return;
    
    const donations = getStoredDonations();
    const item = donations.find(d => d.id === id);
    if (!item) return;

    const modalTitle = document.getElementById("claim-modal-food-title");
    const modalSource = document.getElementById("claim-modal-source");
    const modalPhone = document.getElementById("claim-modal-phone");

    if (modalTitle) modalTitle.textContent = item.foodTitle;
    if (modalSource) modalSource.textContent = `${item.sourceName} (${item.servings})`;
    if (modalPhone) modalPhone.textContent = `Coordinator Contact: ${item.contactPhone} (${item.contactPerson})`;

    modal.classList.add("active");
}

function closeClaimModal() {
    const modal = document.getElementById("claim-modal");
    if (modal) modal.classList.remove("active");
    activeClaimId = null;
}

// Handle Claim Form Submission
function handleClaimSubmit(e) {
    e.preventDefault();
    if (!activeClaimId) return;

    const ngoName = document.getElementById("claim-ngo-name")?.value || "Community Volunteer Rescue";
    const volunteerPhone = document.getElementById("claim-volunteer-phone")?.value || "+91 94421 78905";

    const donations = getStoredDonations();
    const index = donations.findIndex(d => d.id === activeClaimId);
    if (index !== -1) {
        donations[index].status = "claimed";
        donations[index].claimedBy = ngoName;
        donations[index].claimTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        saveDonations(donations);
        showToast(`Success! Food claimed for ${ngoName}. Mess coordinator notified.`);
        renderDonationsGrid();
        closeClaimModal();
    }
}

// Handle New Donation Form Submission
function handleDonationSubmit(e) {
    e.preventDefault();
    const form = e.target;

    const sourceType = form.querySelector('[name="sourceType"]')?.value || "mess";
    const sourceName = form.querySelector('[name="sourceName"]')?.value || "Campus Mess";
    const contactPerson = form.querySelector('[name="contactPerson"]')?.value || "Coordinator";
    const contactPhone = form.querySelector('[name="contactPhone"]')?.value || "+91 98765 43210";
    const foodTitle = form.querySelector('[name="foodTitle"]')?.value || "Surplus Cooked Meals";
    const category = form.querySelector('[name="category"]')?.value || "Cooked Meals";
    const servings = form.querySelector('[name="servings"]')?.value || "50 Servings";
    const diet = form.querySelector('[name="diet"]')?.value || "Pure Veg";
    const location = form.querySelector('[name="location"]')?.value || "Campus Dining Hall";
    const expiryHours = parseInt(form.querySelector('[name="expiryHours"]')?.value || "4", 10);
    const storageCondition = form.querySelector('[name="storageCondition"]')?.value || "Covered clean containers";
    const isUrgent = form.querySelector('[name="isUrgent"]')?.checked || false;
    const notes = form.querySelector('[name="notes"]')?.value || "Fresh food surplus ready for rescue.";

    const newDonation = {
        id: "ff-" + Date.now().toString().slice(-4),
        sourceType,
        sourceName,
        contactPerson,
        contactPhone,
        foodTitle,
        category,
        servings,
        diet,
        location,
        prepTime: "Just now",
        expiryHours,
        storageCondition,
        status: "available",
        isUrgent,
        notes
    };

    const donations = getStoredDonations();
    donations.unshift(newDonation);
    saveDonations(donations);

    showToast(`Donation registered successfully from ${sourceName}! Volunteers alerted.`);
    form.reset();

    // Re-render if on page with grid
    renderDonationsGrid();

    // If there's a success banner or redirect
    const successMsg = document.getElementById("donation-success-banner");
    if (successMsg) {
        successMsg.style.display = "block";
        setTimeout(() => { successMsg.style.display = "none"; }, 5000);
    }
}

// Animated Stat Counters
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;

    let animated = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target') || counter.textContent.replace(/[^0-9]/g, ''), 10);
                    if (!target) return;
                    let count = 0;
                    const duration = 1800; // ms
                    const increment = target / (duration / 25);
                    const timer = setInterval(() => {
                        count += increment;
                        if (count >= target) {
                            counter.textContent = target.toLocaleString() + (counter.getAttribute('data-suffix') || "+");
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(count).toLocaleString() + (counter.getAttribute('data-suffix') || "+");
                        }
                    }, 25);
                });
            }
        });
    }, { threshold: 0.2 });

    const statsBanner = document.querySelector('.stats-banner');
    if (statsBanner) observer.observe(statsBanner);
}

// FAQ Accordion
function initFaq() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(i => i.classList.remove('active'));
                if (!isActive) item.classList.add('active');
            });
        }
    });
}

// Document Ready Initialization
document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Menu Logic (Robust and accessible)
    const menuButton = document.querySelector("#mobile-menu");
    const menu = document.querySelector(".navbar__menu");

    if (menuButton && menu) {
        const closeMenu = () => {
            menuButton.classList.remove("is-active");
            menu.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
        };

        const openMenu = () => {
            menuButton.classList.add("is-active");
            menu.classList.add("active");
            menuButton.setAttribute("aria-expanded", "true");
        };

        menuButton.addEventListener("click", () => {
            const isOpen = menuButton.getAttribute("aria-expanded") === "true";
            isOpen ? closeMenu() : openMenu();
        });

        menu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeMenu();
                menuButton.focus();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 960) closeMenu();
        });
    }

    // 2. Active Link Highlight
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navbar__links").forEach(link => {
        const href = link.getAttribute("href");
        if (href && (href === currentPath || (currentPath === "" && href === "index.html"))) {
            link.classList.add("active");
        }
    });

    // 3. Render Donation Grid & Setup Filters
    const donationsGrid = document.getElementById("donations-grid");
    if (donationsGrid) {
        renderDonationsGrid("all", "");

        const filterBtns = document.querySelectorAll(".filter-btn");
        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                const filter = btn.getAttribute("data-filter") || "all";
                const searchTerm = document.getElementById("search-donations")?.value || "";
                renderDonationsGrid(filter, searchTerm);
            });
        });

        const searchInput = document.getElementById("search-donations");
        if (searchInput) {
            searchInput.addEventListener("input", (e) => {
                const activeBtn = document.querySelector(".filter-btn.active");
                const filter = activeBtn ? activeBtn.getAttribute("data-filter") : "all";
                renderDonationsGrid(filter, e.target.value);
            });
        }
    }

    // 4. Donation Form Submit
    const donationForm = document.getElementById("food-donation-form");
    if (donationForm) {
        donationForm.addEventListener("submit", handleDonationSubmit);
    }

    // 5. Claim Modal Listener
    const claimForm = document.getElementById("claim-food-form");
    if (claimForm) {
        claimForm.addEventListener("submit", handleClaimSubmit);
    }

    // 6. Quick Demo Autofill button for Mess or Food Court
    const autofillMessBtn = document.getElementById("btn-autofill-mess");
    if (autofillMessBtn && donationForm) {
        autofillMessBtn.addEventListener("click", () => {
            const rand = generateRandomContact();
            donationForm.querySelector('[name="sourceType"]').value = "mess";
            donationForm.querySelector('[name="sourceName"]').value = "Tagore Hostel Central Mess (Unit 2)";
            donationForm.querySelector('[name="contactPerson"]').value = rand.name;
            donationForm.querySelector('[name="contactPhone"]').value = rand.phone;
            donationForm.querySelector('[name="foodTitle"]').value = "80 Servings Dal Makhani, Jeera Rice & 150 Rotis";
            donationForm.querySelector('[name="category"]').value = "Cooked Meals";
            donationForm.querySelector('[name="servings"]').value = "80 Plates (~30 kg)";
            donationForm.querySelector('[name="diet"]').value = "Pure Veg";
            donationForm.querySelector('[name="location"]').value = "Hostel Compound Block C, University Campus";
            donationForm.querySelector('[name="expiryHours"]').value = "4";
            donationForm.querySelector('[name="isUrgent"]').checked = true;
            donationForm.querySelector('[name="notes"]').value = "Fresh dinner surplus. Kept hot in commercial insulated containers. Immediate dispatch ready.";
            showToast("Mess surplus template loaded! You can modify or submit.", "info");
        });
    }

    const autofillFoodCourtBtn = document.getElementById("btn-autofill-foodcourt");
    if (autofillFoodCourtBtn && donationForm) {
        autofillFoodCourtBtn.addEventListener("click", () => {
            const rand = generateRandomContact();
            donationForm.querySelector('[name="sourceType"]').value = "foodcourt";
            donationForm.querySelector('[name="sourceName"]').value = "Grand Plaza Mall Food Court - Wok & Roll";
            donationForm.querySelector('[name="contactPerson"]').value = rand.name;
            donationForm.querySelector('[name="contactPhone"]').value = rand.phone;
            donationForm.querySelector('[name="foodTitle"]').value = "40 Boxed Veg Fried Rice & Hakka Noodles Bowls";
            donationForm.querySelector('[name="category"]').value = "Packed Meals";
            donationForm.querySelector('[name="servings"]').value = "40 Individual Meal Boxes";
            donationForm.querySelector('[name="diet"]').value = "Veg / Vegan";
            donationForm.querySelector('[name="location"]').value = "Level 4 Food Pavilion, Stall #12, Grand Plaza Mall";
            donationForm.querySelector('[name="expiryHours"]').value = "5";
            donationForm.querySelector('[name="isUrgent"]').checked = false;
            donationForm.querySelector('[name="notes"]').value = "Freshly sealed restaurant-grade meal boxes prepared for evening close. Great condition.";
            showToast("Food Court template loaded! You can modify or submit.", "info");
        });
    }

    // 7. General Contact Form
    const contactForm = document.getElementById("general-contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const senderName = document.getElementById("contact-name")?.value || "Friend";
            showToast(`Thank you ${senderName}! Our emergency food team has received your query and will call back shortly.`);
            contactForm.reset();
        });
    }

    // 8. Sign Up / Sign In Form
    const signupForm = document.getElementById("auth-form");
    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const role = document.getElementById("auth-role")?.value || "Mess / Food Court Donor";
            const name = document.getElementById("auth-name")?.value || "Partner";
            showToast(`Welcome ${name}! Your ${role} profile has been authenticated.`);
            setTimeout(() => {
                window.location.href = "Food-Donation.html";
            }, 1200);
        });
    }

    // 9. Initialize Accordion & Counters
    initFaq();
    initAnimatedCounters();
});
