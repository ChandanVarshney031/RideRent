import { 
  getCars, 
  addCar, 
  updateCar, 
  deleteCar, 
  getBookings, 
  addBooking, 
  updateBookingStatus, 
  updateBookingPaymentStatus, 
  isCarAvailable,
  getCarBookedDates,
  getReviewsForCar,
  addReview
} from "./src/storage.js";
import { getAdminDashboardStats } from "./src/admin.js";
import {
  getCurrentUser,
  loginUser,
  registerUser,
  logoutUser,
  initializeUserDatabase
} from "./src/auth.js";

// State management
let activeView = "explore-view";
let selectedCar = null;
let bookingDates = { start: "", end: "" };
let activeAdminTab = "tab-bookings";
let currentUser = null;
let checkoutPausedCar = null;

// Date utility functions
function getDaysBetween(startStr, endStr) {
  const start = new Date(startStr + "T00:00:00");
  const end = new Date(endStr + "T00:00:00");
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // inclusive
}

function formatDateDisplay(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

// Update User Authentication Panel UI
function updateAuthUI() {
  const loginBtn = document.getElementById("btn-header-login");
  const userBadge = document.getElementById("header-user-profile");
  const userNameEl = document.getElementById("header-user-name");
  const roleTagEl = document.getElementById("header-role-tag");
  const userAvatarEl = document.getElementById("header-user-avatar");
  const adminNavBtn = document.getElementById("btn-nav-admin");
  
  if (currentUser) {
    loginBtn.classList.add("hidden");
    userBadge.classList.remove("hidden");
    userNameEl.textContent = currentUser.name;
    
    roleTagEl.textContent = currentUser.role;
    roleTagEl.className = `role-tag ${currentUser.role.toLowerCase()}`;
    
    userAvatarEl.textContent = currentUser.name.charAt(0).toUpperCase();
    
    if (currentUser.role === "Admin") {
      adminNavBtn.classList.remove("hidden");
    } else {
      adminNavBtn.classList.add("hidden");
      if (activeView === "admin-view") {
        switchView("explore-view");
      }
    }
  } else {
    loginBtn.classList.remove("hidden");
    userBadge.classList.add("hidden");
    adminNavBtn.classList.add("hidden");
    
    if (activeView === "admin-view") {
      switchView("explore-view");
    }
  }
}

// Initial Loading & View Router
document.addEventListener("DOMContentLoaded", async () => {
  // Setup theme
  initTheme();
  
  // Initialize Local User DB & Session
  initializeUserDatabase();
  currentUser = await getCurrentUser();
  updateAuthUI();
  
  // Set current date in footer
  const footerTime = document.getElementById("footer-time-display");
  if (footerTime) {
    footerTime.textContent = new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' });
  }

  // Setup routing listeners
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
      const target = e.currentTarget.getAttribute("data-target");
      switchView(target);
    });
  });

  // Logo navigation click
  document.getElementById("nav-logo").addEventListener("click", () => {
    switchView("explore-view");
  });

  // Initialize Catalog
  initCatalog();

  // Setup Global Event Listeners
  setupEventListeners();

  // Draw initial view
  switchView("explore-view");

  // Create initial icons
  lucide.createIcons();
});

// Theme Setup
function initTheme() {
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const savedTheme = localStorage.getItem("riderent_theme") || "dark";
  
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }

  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const currentTheme = document.body.classList.contains("dark-theme") ? "dark" : "light";
    localStorage.setItem("riderent_theme", currentTheme);
  });
}

// View Routing Switcher
function switchView(viewId) {
  activeView = viewId;
  
  // Update nav UI active states
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("data-target") === viewId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Switch sections visibility
  document.querySelectorAll(".app-view").forEach(section => {
    if (section.id === viewId) {
      section.classList.add("active");
    } else {
      section.classList.remove("active");
    }
  });

  // View-specific loaders
  if (viewId === "explore-view") {
    renderCatalog();
  } else if (viewId === "bookings-view") {
    renderCustomerBookings();
  } else if (viewId === "admin-view") {
    const authorizedContent = document.getElementById("admin-authorized-content");
    const unauthorizedContent = document.getElementById("admin-unauthorized-content");
    
    if (currentUser && currentUser.role === "Admin") {
      authorizedContent.classList.remove("hidden");
      unauthorizedContent.classList.add("hidden");
      renderAdminDashboard();
    } else {
      authorizedContent.classList.add("hidden");
      unauthorizedContent.classList.remove("hidden");
      lucide.createIcons();
    }
  }
}

/* ==========================================
   FLEET EXPLORER CATALOG LOGIC
   ========================================== */

function initCatalog() {
  // Bind live filter controls
  document.getElementById("search-input").addEventListener("input", renderCatalog);
  document.getElementById("price-filter").addEventListener("input", (e) => {
    document.getElementById("price-slider-value").textContent = e.target.value;
    renderCatalog();
  });
  document.getElementById("fuel-filter").addEventListener("change", renderCatalog);
  document.getElementById("transmission-filter").addEventListener("change", renderCatalog);
  document.getElementById("sort-select").addEventListener("change", renderCatalog);
  
  // Category Pills
  const pills = document.querySelectorAll("#category-filter-pills .pill");
  pills.forEach(pill => {
    pill.addEventListener("click", (e) => {
      pills.forEach(p => p.classList.remove("active"));
      e.currentTarget.classList.add("active");
      renderCatalog();
    });
  });

  // Reset Filters
  document.getElementById("btn-clear-filters").addEventListener("click", () => {
    document.getElementById("search-input").value = "";
    document.getElementById("price-filter").value = 450;
    document.getElementById("price-slider-value").textContent = 450;
    document.getElementById("fuel-filter").value = "all";
    document.getElementById("transmission-filter").value = "all";
    document.getElementById("sort-select").value = "recommended";
    
    pills.forEach(p => p.classList.remove("active"));
    document.querySelector('#category-filter-pills [data-category="all"]').classList.add("active");
    
    // Clear global search dates
    document.getElementById("hero-start-date").value = "";
    document.getElementById("hero-end-date").value = "";
    bookingDates = { start: "", end: "" };

    renderCatalog();
  });

  // Hero Date Inputs
  const todayStr = new Date().toISOString().split("T")[0];
  document.getElementById("hero-start-date").min = todayStr;
  document.getElementById("hero-end-date").min = todayStr;

  document.getElementById("hero-start-date").addEventListener("change", (e) => {
    document.getElementById("hero-end-date").min = e.target.value;
    bookingDates.start = e.target.value;
  });

  document.getElementById("hero-end-date").addEventListener("change", (e) => {
    bookingDates.end = e.target.value;
  });

  document.getElementById("hero-search-btn").addEventListener("click", () => {
    if (!bookingDates.start || !bookingDates.end) {
      alert("Please select both Pickup and Return dates to filter availability.");
      return;
    }
    renderCatalog();
  });
}

function renderCatalog() {
  const cars = getCars();
  const searchVal = document.getElementById("search-input").value.toLowerCase();
  const activePill = document.querySelector("#category-filter-pills .pill.active").getAttribute("data-category");
  const maxPrice = parseFloat(document.getElementById("price-filter").value);
  const fuelVal = document.getElementById("fuel-filter").value;
  const transVal = document.getElementById("transmission-filter").value;
  const sortVal = document.getElementById("sort-select").value;

  // Filter logic
  let filteredCars = cars.filter(car => {
    // 1. Text Search
    const matchesText = car.brand.toLowerCase().includes(searchVal) ||
                        car.model.toLowerCase().includes(searchVal) ||
                        car.description.toLowerCase().includes(searchVal);
    
    // 2. Category
    const matchesCategory = activePill === "all" || car.category === activePill;
    
    // 3. Price
    const matchesPrice = car.price <= maxPrice;
    
    // 4. Fuel
    const matchesFuel = fuelVal === "all" || car.fuel === fuelVal;
    
    // 5. Transmission
    const matchesTransmission = transVal === "all" || car.transmission === transVal;

    // 6. Dates Availability (if selected)
    let matchesAvailability = true;
    if (bookingDates.start && bookingDates.end) {
      matchesAvailability = isCarAvailable(car.id, bookingDates.start, bookingDates.end);
    }

    return matchesText && matchesCategory && matchesPrice && matchesFuel && matchesTransmission && matchesAvailability;
  });

  // Sort logic
  if (sortVal === "price-low") {
    filteredCars.sort((a, b) => a.price - b.price);
  } else if (sortVal === "price-high") {
    filteredCars.sort((a, b) => b.price - a.price);
  } else if (sortVal === "rating") {
    filteredCars.sort((a, b) => b.rating - a.rating);
  }

  // Update counts
  document.getElementById("cars-count-val").textContent = filteredCars.length;

  const catalogGrid = document.getElementById("cars-catalog-grid");
  catalogGrid.innerHTML = "";

  if (filteredCars.length === 0) {
    catalogGrid.innerHTML = `
      <div class="empty-state-card col-span-full" style="grid-column: 1 / -1; padding: 48px; text-align: center; color: var(--text-secondary);">
        <i data-lucide="info" style="width: 48px; height: 48px; margin-bottom: 16px; color: var(--accent-primary);"></i>
        <h3>No cars found matching filters</h3>
        <p>Try refining your filters, expanding your price range, or searching for other dates.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  filteredCars.forEach(car => {
    const card = document.createElement("div");
    card.className = "car-card";
    
    // Check if dates are defined to add availability badge
    let dateBadge = "";
    if (bookingDates.start && bookingDates.end) {
      dateBadge = `<span class="badge badge-confirmed" style="position: absolute; bottom: 12px; right: 12px;">Available</span>`;
    }

    card.innerHTML = `
      <div class="car-image-container">
        <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy">
        <span class="car-badge">${car.category}</span>
        <span class="car-rating-badge"><i data-lucide="star" style="width: 12px; height: 12px; fill: #fbbf24;"></i> ${car.rating.toFixed(1)}</span>
        ${dateBadge}
      </div>
      <div class="car-card-body">
        <div class="car-card-header">
          <span class="car-brand">${car.brand}</span>
          <h3 class="car-title">${car.model}</h3>
        </div>
        <div class="car-specs-strip">
          <div class="spec-item">
            <i data-lucide="fuel"></i>
            <span>${car.fuel}</span>
          </div>
          <div class="spec-item">
            <i data-lucide="gauge"></i>
            <span>${car.transmission}</span>
          </div>
          <div class="spec-item">
            <i data-lucide="users"></i>
            <span>${car.seats} Seats</span>
          </div>
        </div>
        <div class="car-card-footer">
          <div class="car-price-unit">
            <strong>$${car.price}</strong> / day
          </div>
          <button class="btn btn-primary btn-sm btn-view-details" data-car-id="${car.id}">
            View Details <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>
          </button>
        </div>
      </div>
    `;
    
    // Click detail handler
    card.querySelector(".btn-view-details").addEventListener("click", () => {
      openDetailsModal(car);
    });

    catalogGrid.appendChild(card);
  });

  lucide.createIcons();
}

/* ==========================================
   CAR DETAIL MODAL LOGIC & REVIEWS
   ========================================== */

function renderReviewsList(carId, containerEl, countEl) {
  const reviews = getReviewsForCar(carId);
  countEl.textContent = reviews.length;
  containerEl.innerHTML = "";

  if (reviews.length === 0) {
    containerEl.innerHTML = `
      <div style="padding: 24px; text-align: center; color: var(--text-secondary); background-color: var(--bg-secondary); border-radius: var(--border-radius-md); border: 1px dashed var(--border-color); grid-column: 1 / -1; width:100%;">
        <i data-lucide="message-square" style="width: 32px; height: 32px; margin-bottom: 8px; color: var(--text-muted);"></i>
        <p style="font-size:0.85rem;">No reviews yet for this vehicle. Be the first to write one!</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  // Show newest reviews first
  const sortedReviews = [...reviews].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  sortedReviews.forEach(rev => {
    const card = document.createElement("div");
    card.className = "review-card";
    
    // Generate stars HTML
    let starsHtml = "";
    for (let i = 1; i <= 5; i++) {
      if (i <= rev.rating) {
        starsHtml += `<i data-lucide="star" style="width: 14px; height: 14px; fill: #fbbf24; color: #fbbf24;"></i>`;
      } else {
        starsHtml += `<i data-lucide="star" style="width: 14px; height: 14px; color: var(--text-muted);"></i>`;
      }
    }

    const dateDisplay = formatDateDisplay(rev.date.split("T")[0]);
    const initial = rev.userName ? rev.userName.charAt(0) : "U";

    card.innerHTML = `
      <div class="review-card-header">
        <div class="review-user-info">
          <div class="user-avatar-initial">${initial}</div>
          <div class="review-user-details">
            <span class="review-user-name">${rev.userName}</span>
            <span class="review-date">${dateDisplay}</span>
          </div>
        </div>
        <div class="review-stars">
          ${starsHtml}
        </div>
      </div>
      <p class="review-comment">${rev.comment}</p>
    `;
    containerEl.appendChild(card);
  });
  
  lucide.createIcons();
}

function openDetailsModal(car) {
  selectedCar = car;
  const modal = document.getElementById("car-details-modal");
  const container = document.getElementById("detail-modal-content");

  // Sync dates with main picker if they exist
  let startVal = bookingDates.start || "";
  let endVal = bookingDates.end || "";

  // Prepare modal template
  const reviews = getReviewsForCar(car.id);

  container.innerHTML = `
    <!-- Top Details Grid -->
    <div class="detail-modal-grid">
      <!-- Left Column Image -->
      <div class="detail-image-section">
        <img src="${car.image}" alt="${car.brand} ${car.model}">
      </div>
      
      <!-- Right Column Information -->
      <div class="detail-info-section">
        <span class="detail-brand">${car.brand}</span>
        <h2 class="detail-title">${car.model} (${car.year})</h2>
        <p class="detail-desc">${car.description || "Indulge in premium comfort and top-tier handling. Perfect for weekend getaways, business trips, or making a grand entrance."}</p>
        
        <div class="detail-specs-grid">
          <div class="detail-spec-pill">
            <i data-lucide="fuel"></i>
            <div class="detail-spec-info">
              <label>Fuel Type</label>
              <span>${car.fuel}</span>
            </div>
          </div>
          <div class="detail-spec-pill">
            <i data-lucide="gauge"></i>
            <div class="detail-spec-info">
              <label>Gearbox</label>
              <span>${car.transmission}</span>
            </div>
          </div>
          <div class="detail-spec-pill">
            <i data-lucide="users"></i>
            <div class="detail-spec-info">
              <label>Capacity</label>
              <span>${car.seats} Passengers</span>
            </div>
          </div>
          <div class="detail-spec-pill">
            <i data-lucide="star" style="color: #fbbf24;"></i>
            <div class="detail-spec-info">
              <label>Rating</label>
              <span id="detail-modal-rating-text">${car.rating.toFixed(1)} / 5.0</span>
            </div>
          </div>
        </div>

        <!-- Availability Date Checker Widget -->
        <div class="modal-availability-checker">
          <div class="availability-title">
            <i data-lucide="calendar"></i> Check Rental Dates
          </div>
          <div class="availability-inputs">
            <div style="flex: 1;">
              <label style="font-size: 0.75rem; color: var(--text-secondary); display:block; margin-bottom:4px;">Pickup</label>
              <input type="date" id="modal-start-date" class="form-control" value="${startVal}">
            </div>
            <div style="flex: 1;">
              <label style="font-size: 0.75rem; color: var(--text-secondary); display:block; margin-bottom:4px;">Return</label>
              <input type="date" id="modal-end-date" class="form-control" value="${endVal}">
            </div>
          </div>

          <div id="modal-date-feedback" class="availability-feedback hidden"></div>

          <button class="btn btn-primary btn-block btn-lg" id="btn-proceed-checkout" disabled>
            Rent For $${car.price}/Day
          </button>
        </div>
      </div>
    </div>

    <!-- Full Width Reviews Section -->
    <div class="detail-reviews-section">
      <div class="reviews-header-row">
        <h3><i data-lucide="message-square" style="color:var(--accent-primary);"></i> Customer Reviews (<span id="modal-reviews-count">${reviews.length}</span>)</h3>
      </div>
      
      <div class="reviews-layout">
        <!-- Left: Reviews list -->
        <div class="reviews-list-col">
          <div class="reviews-list" id="modal-reviews-list-container">
            <!-- Dynamically populated -->
          </div>
        </div>

        <!-- Right: Submit Review Form -->
        <div class="review-form-col">
          <div class="review-form-card">
            <h4>Share Your Experience</h4>
            <p>Tell others what you think about renting this vehicle.</p>
            
            <form id="details-add-review-form">
              <div class="form-group">
                <label class="required-field">Your Rating</label>
                <div class="star-rating-selector" id="star-rating-buttons">
                  <button type="button" class="star-btn active" data-value="1" title="1 Star"><i data-lucide="star"></i></button>
                  <button type="button" class="star-btn active" data-value="2" title="2 Stars"><i data-lucide="star"></i></button>
                  <button type="button" class="star-btn active" data-value="3" title="3 Stars"><i data-lucide="star"></i></button>
                  <button type="button" class="star-btn active" data-value="4" title="4 Stars"><i data-lucide="star"></i></button>
                  <button type="button" class="star-btn active" data-value="5" title="5 Stars"><i data-lucide="star"></i></button>
                </div>
                <input type="hidden" id="review-input-rating" value="5">
              </div>

              <div class="form-group">
                <label for="review-input-name" class="required-field">Your Name</label>
                <input type="text" id="review-input-name" class="form-control" placeholder="Jane Doe" required>
              </div>

              <div class="form-group">
                <label for="review-input-comment" class="required-field">Comments</label>
                <textarea id="review-input-comment" class="form-control" rows="3" placeholder="Tell us about performance, cleanliness..." required></textarea>
              </div>

              <button type="submit" class="btn btn-secondary btn-block">Submit Review</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind inline date selector triggers
  const modalStart = document.getElementById("modal-start-date");
  const modalEnd = document.getElementById("modal-end-date");
  const todayStr = new Date().toISOString().split("T")[0];

  modalStart.min = todayStr;
  modalEnd.min = todayStr;

  if (startVal) modalEnd.min = startVal;

  const triggerAvailabilityCheck = () => {
    const s = modalStart.value;
    const e = modalEnd.value;
    const feedback = document.getElementById("modal-date-feedback");
    const bookBtn = document.getElementById("btn-proceed-checkout");

    if (!s || !e) {
      feedback.classList.add("hidden");
      bookBtn.disabled = true;
      return;
    }

    if (new Date(s) > new Date(e)) {
      feedback.classList.remove("hidden");
      feedback.className = "availability-feedback conflict";
      feedback.innerHTML = `<i data-lucide="alert-triangle"></i> Return date cannot be before pickup date!`;
      bookBtn.disabled = true;
      lucide.createIcons();
      return;
    }

    const available = isCarAvailable(car.id, s, e);
    feedback.classList.remove("hidden");
    
    if (available) {
      feedback.className = "availability-feedback available";
      feedback.innerHTML = `<i data-lucide="check-circle-2"></i> Excellent! This vehicle is available.`;
      bookBtn.disabled = false;
      bookingDates.start = s;
      bookingDates.end = e;
      // Sync landing page dates
      document.getElementById("hero-start-date").value = s;
      document.getElementById("hero-end-date").value = e;
    } else {
      feedback.className = "availability-feedback conflict";
      feedback.innerHTML = `<i data-lucide="x-circle"></i> Regret! Already reserved during these dates.`;
      bookBtn.disabled = true;
    }
    lucide.createIcons();
  };

  modalStart.addEventListener("change", (e) => {
    modalEnd.min = e.target.value;
    triggerAvailabilityCheck();
  });
  modalEnd.addEventListener("change", triggerAvailabilityCheck);

  // Trigger once initially if dates are set
  triggerAvailabilityCheck();

  // Render list of reviews
  const reviewsContainer = document.getElementById("modal-reviews-list-container");
  const reviewsCount = document.getElementById("modal-reviews-count");
  renderReviewsList(car.id, reviewsContainer, reviewsCount);

  // Setup star rating click / hover effects
  const starBtns = document.querySelectorAll("#star-rating-buttons .star-btn");
  const ratingInput = document.getElementById("review-input-rating");
  
  const updateStarsUI = (val) => {
    starBtns.forEach(btn => {
      const btnVal = parseInt(btn.getAttribute("data-value"));
      if (btnVal <= val) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  };

  starBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const val = parseInt(btn.getAttribute("data-value"));
      ratingInput.value = val;
      updateStarsUI(val);
    });

    btn.addEventListener("mouseenter", () => {
      const val = parseInt(btn.getAttribute("data-value"));
      starBtns.forEach(b => {
        if (parseInt(b.getAttribute("data-value")) <= val) {
          b.classList.add("hovered");
        } else {
          b.classList.remove("hovered");
        }
      });
    });

    btn.addEventListener("mouseleave", () => {
      starBtns.forEach(b => b.classList.remove("hovered"));
    });
  });

  // Wire submission form handler
  const reviewForm = document.getElementById("details-add-review-form");
  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const userName = document.getElementById("review-input-name").value.trim();
    const comment = document.getElementById("review-input-comment").value.trim();
    const rating = parseInt(ratingInput.value);

    // Save review
    addReview({
      carId: car.id,
      userName,
      comment,
      rating
    });

    // Reset review form inputs
    reviewForm.reset();
    ratingInput.value = 5;
    updateStarsUI(5);

    // Refresh reviews UI list
    renderReviewsList(car.id, reviewsContainer, reviewsCount);

    // Refresh average rating displays
    const updatedCars = getCars();
    const updatedCar = updatedCars.find(c => c.id === car.id);
    if (updatedCar) {
      document.getElementById("detail-modal-rating-text").textContent = `${updatedCar.rating.toFixed(1)} / 5.0`;
    }

    // Refresh main catalog cards so rating is updated in fleet view
    renderCatalog();
  });

  // Proceed checkout listener
  document.getElementById("btn-proceed-checkout").addEventListener("click", () => {
    modal.classList.add("hidden");
    if (!currentUser) {
      checkoutPausedCar = car;
      document.getElementById("auth-modal").classList.remove("hidden");
    } else {
      openCheckoutModal();
    }
  });

  modal.classList.remove("hidden");
  lucide.createIcons();
}

/* ==========================================
   CHECKOUT & TRANSACTION LOGIC
   ========================================== */

function openCheckoutModal() {
  const modal = document.getElementById("checkout-modal");
  const summaryDetails = document.getElementById("checkout-summary-details");
  
  const dailyRate = selectedCar.price;
  const days = getDaysBetween(bookingDates.start, bookingDates.end);
  const subtotal = dailyRate * days;
  const fee = 25.00; // Simulated service fee
  const tax = Math.round((subtotal + fee) * 0.08); // 8% sales tax
  const total = subtotal + fee + tax;

  // Clear inputs
  document.getElementById("checkout-payment-form").reset();

  // Pre-fill user information if logged in
  if (currentUser) {
    document.getElementById("checkout-name").value = currentUser.name;
    document.getElementById("checkout-name").disabled = true;
    document.getElementById("checkout-email").value = currentUser.email;
    document.getElementById("checkout-email").disabled = true;
  } else {
    document.getElementById("checkout-name").disabled = false;
    document.getElementById("checkout-email").disabled = false;
  }

  summaryDetails.innerHTML = `
    <h2>Booking Summary</h2>
    
    <div class="summary-vehicle-card">
      <div class="summary-thumb">
        <img src="${selectedCar.image}" alt="${selectedCar.brand} ${selectedCar.model}">
      </div>
      <div class="summary-name">
        <span>${selectedCar.category}</span>
        <h4>${selectedCar.brand} ${selectedCar.model}</h4>
      </div>
    </div>

    <div class="summary-dates-card">
      <div class="summary-date-row">
        <span>Pickup:</span>
        <strong>${formatDateDisplay(bookingDates.start)}</strong>
      </div>
      <div class="summary-date-row">
        <span>Return:</span>
        <strong>${formatDateDisplay(bookingDates.end)}</strong>
      </div>
      <div class="summary-date-row">
        <span>Duration:</span>
        <strong>${days} ${days > 1 ? 'Days' : 'Day'}</strong>
      </div>
    </div>

    <div class="pricing-table">
      <div class="price-row">
        <span>Daily Rental:</span>
        <span>$${dailyRate} x ${days} days</span>
      </div>
      <div class="price-row">
        <span>Service Fee:</span>
        <span>$${fee.toFixed(2)}</span>
      </div>
      <div class="price-row">
        <span>Taxes & VAT (8%):</span>
        <span>$${tax.toFixed(2)}</span>
      </div>
      <div class="price-row total">
        <span>Estimated Total:</span>
        <span>$${total.toFixed(2)}</span>
      </div>
    </div>

    <div class="guarantee-note">
      <i data-lucide="shield-check"></i>
      <div>
        <strong>Best Price Guaranteed</strong>
        <p style="margin-top: 4px; font-size: 0.75rem; line-height:1.3;">RideRent guarantees the highest security standards. The reservation will be finalized instantly.</p>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  lucide.createIcons();
}

function processPayment(name, email, cardName, paymentMethod) {
  // Show global dialog
  const transModal = document.getElementById("transaction-loading-modal");
  const procState = document.getElementById("transaction-processing-state");
  const succState = document.getElementById("transaction-success-state");
  const receiptBox = document.getElementById("transaction-receipt-details");

  transModal.classList.remove("hidden");
  procState.classList.remove("hidden");
  succState.classList.add("hidden");

  // Create booking object
  const days = getDaysBetween(bookingDates.start, bookingDates.end);
  const subtotal = selectedCar.price * days;
  const fee = 25.00;
  const tax = Math.round((subtotal + fee) * 0.08);
  const total = subtotal + fee + tax;
  
  const bookingId = `booking-${Math.floor(100000 + Math.random() * 900000)}`;

  const booking = {
    id: bookingId,
    carId: selectedCar.id,
    carName: `${selectedCar.brand} ${selectedCar.model}`,
    userEmail: email.trim().toLowerCase(),
    userName: name,
    startDate: bookingDates.start,
    endDate: bookingDates.end,
    totalDays: days,
    totalPrice: total,
    status: "Confirmed",
    paymentStatus: "Paid",
    paymentMethod: paymentMethod || "Credit Card",
  };

  // Simulate payment processing latency
  setTimeout(() => {
    // Add to Local Storage
    addBooking(booking);

    // Populate Receipt
    receiptBox.innerHTML = `
      <div class="receipt-title">
        <span>TRANSACTION RECEIPT</span>
        <span>ID: ${bookingId}</span>
      </div>
      <div class="receipt-row">
        <span>Vehicle:</span>
        <strong>${selectedCar.brand} ${selectedCar.model}</strong>
      </div>
      <div class="receipt-row">
        <span>Renter:</span>
        <strong>${name} (${email})</strong>
      </div>
      <div class="receipt-row">
        <span>Rental Period:</span>
        <strong>${formatDateDisplay(bookingDates.start)} - ${formatDateDisplay(bookingDates.end)}</strong>
      </div>
      <div class="receipt-row">
        <span>Duration:</span>
        <strong>${days} ${days > 1 ? 'Days' : 'Day'}</strong>
      </div>
      <div class="receipt-row" style="border-top: 1px dashed var(--border-color); padding-top: 8px; margin-top:8px;">
        <span>Amount Charged:</span>
        <strong class="text-gradient" style="font-size: 1.1rem;">$${total.toFixed(2)}</strong>
      </div>
    `;

    // Swap state
    procState.classList.add("hidden");
    succState.classList.remove("hidden");
    
    // Auto lookup bookings for this customer
    document.getElementById("lookup-email-input").value = email.trim().toLowerCase();

  }, 1800);
}

/* ==========================================
   CUSTOMER MY BOOKINGS VIEWS
   ========================================== */

function renderCustomerBookings() {
  const lookupCard = document.querySelector(".booking-lookup-card");
  const lookupRow = document.querySelector(".lookup-form-row");
  const emailInputEl = document.getElementById("lookup-email-input");
  const resultSec = document.getElementById("lookup-results-section");
  const listGrid = document.getElementById("customer-bookings-list");

  let emailInput = "";
  if (currentUser) {
    emailInput = currentUser.email.trim().toLowerCase();
    lookupCard.querySelector("h3").innerHTML = `<i data-lucide="check-circle-2" style="color:var(--success);"></i> Secure Personal Rentals`;
    lookupCard.querySelector("p").innerHTML = `Logged in as <strong class="text-gradient">${currentUser.name} (${currentUser.email})</strong>. Managing your premium vehicle reservations.`;
    lookupRow.classList.add("hidden");
  } else {
    emailInput = emailInputEl.value.trim().toLowerCase();
    lookupCard.querySelector("h3").innerHTML = `<i data-lucide="search"></i> Locate Your Rentals`;
    lookupCard.querySelector("p").innerHTML = `Enter the email address you used to book your car to view details and history. Or <a href="#" id="bookings-signin-link" style="color:var(--accent-primary);font-weight:600;text-decoration:none;">Sign In</a> for instant access.`;
    lookupRow.classList.remove("hidden");
    
    // Add event listener to dynamically created signin link
    const signinLink = document.getElementById("bookings-signin-link");
    if (signinLink) {
      signinLink.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("auth-modal").classList.remove("hidden");
      });
    }

    if (!emailInput) {
      resultSec.classList.add("hidden");
      lucide.createIcons();
      return;
    }
  }

  const bookings = getBookings();
  const customerBookings = bookings.filter(b => b.userEmail === emailInput);

  resultSec.classList.remove("hidden");
  document.getElementById("searched-email-text").textContent = emailInput;
  listGrid.innerHTML = "";

  if (customerBookings.length === 0) {
    listGrid.innerHTML = `
      <div class="empty-state-card col-span-full" style="grid-column: 1 / -1; padding: 32px; text-align: center; color: var(--text-secondary); width:100%;">
        <i data-lucide="frown" style="width: 42px; height: 42px; margin-bottom: 12px; color: var(--text-muted);"></i>
        <h4>No booking logs found</h4>
        <p>We couldn't find any rentals associated with that email. Make sure it's spelt correctly.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  // Sort bookings showing newer first
  customerBookings.sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

  customerBookings.forEach(booking => {
    const card = document.createElement("div");
    card.className = "booking-card";

    let actionBtn = "";
    const isCancelable = booking.status !== "Cancelled" && booking.status !== "Completed";
    if (isCancelable) {
      actionBtn = `<button class="btn btn-secondary btn-sm btn-cancel-booking" data-booking-id="${booking.id}">Cancel Booking</button>`;
    }

    card.innerHTML = `
      <div class="booking-card-header">
        <div>
          <span class="booking-id-tag">ID: ${booking.id}</span>
          <h4>${booking.carName}</h4>
        </div>
        <span class="badge badge-${booking.status.toLowerCase()}">${booking.status}</span>
      </div>
      <div class="booking-meta-row">
        <div class="meta-item">
          <label>Pickup Date</label>
          <span>${formatDateDisplay(booking.startDate)}</span>
        </div>
        <div class="meta-item">
          <label>Return Date</label>
          <span>${formatDateDisplay(booking.endDate)}</span>
        </div>
      </div>
      <div class="booking-financials">
        <div class="financial-label">
          Total cost (${booking.totalDays} days)<br>
          <span class="badge badge-${booking.paymentStatus.toLowerCase()}" style="margin-top: 4px;">${booking.paymentStatus}</span>
        </div>
        <div class="financial-amount">$${booking.totalPrice}</div>
      </div>
      <div class="booking-card-footer">
        ${actionBtn}
      </div>
    `;

    if (isCancelable) {
      card.querySelector(".btn-cancel-booking").addEventListener("click", () => {
        if (confirm("Are you sure you want to cancel this booking?")) {
          updateBookingStatus(booking.id, "Cancelled");
          renderCustomerBookings();
        }
      });
    }

    listGrid.appendChild(card);
  });

  lucide.createIcons();
}

/* ==========================================
   ADMIN DASHBOARD VIEWS
   ========================================== */

function renderAdminDashboard() {
  const stats = getAdminDashboardStats();

  // KPIs
  document.getElementById("stat-earnings").textContent = `$${stats.totalEarnings.toLocaleString()}`;
  document.getElementById("stat-active-rentals").textContent = stats.activeRentalsCount;
  document.getElementById("stat-fleet-size").textContent = stats.fleetSize;
  document.getElementById("stat-availability-rate").textContent = `${stats.availabilityRate}%`;

  // Draw appropriate tab sub-view
  if (activeAdminTab === "tab-bookings") {
    renderAdminBookingsTable();
  } else if (activeAdminTab === "tab-inventory") {
    renderAdminInventoryTable();
  }
}

function renderAdminBookingsTable() {
  const bookings = getBookings();
  const searchVal = document.getElementById("admin-bookings-search").value.toLowerCase();
  const tbody = document.getElementById("admin-bookings-table-body");
  
  tbody.innerHTML = "";

  const filtered = bookings.filter(b => 
    b.userEmail.toLowerCase().includes(searchVal) ||
    b.carName.toLowerCase().includes(searchVal) ||
    b.id.toLowerCase().includes(searchVal)
  );

  // Sort by date created desc
  filtered.sort((a, b) => new Date(b.createdAt || b.startDate).getTime() - new Date(a.createdAt || a.startDate).getTime());

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-secondary); padding: 32px;">No booking logs found.</td></tr>`;
    return;
  }

  filtered.forEach(booking => {
    const row = document.createElement("tr");

    let actionButtons = "";
    if (booking.status === "Pending") {
      actionButtons += `<button class="btn btn-secondary btn-sm admin-action-btn confirm" title="Confirm Booking" data-id="${booking.id}"><i data-lucide="check" style="width:14px;height:14px;color:var(--success);"></i></button>`;
    }
    if (booking.status !== "Cancelled" && booking.status !== "Completed") {
      actionButtons += `<button class="btn btn-secondary btn-sm admin-action-btn cancel" title="Cancel Booking" data-id="${booking.id}"><i data-lucide="x" style="width:14px;height:14px;color:var(--danger);"></i></button>`;
    }
    if (booking.paymentStatus === "Unpaid" && booking.status !== "Cancelled") {
      actionButtons += `<button class="btn btn-secondary btn-sm admin-action-btn pay" title="Mark Paid" data-id="${booking.id}"><i data-lucide="dollar-sign" style="width:14px;height:14px;color:var(--info);"></i></button>`;
    }
    
    if (actionButtons === "") {
      actionButtons = `<span style="color:var(--text-muted);font-size:0.8rem;">None</span>`;
    } else {
      actionButtons = `<div style="display:flex;gap:4px;">${actionButtons}</div>`;
    }

    row.innerHTML = `
      <td><strong>${booking.id}</strong></td>
      <td>
        <div style="display:flex;flex-direction:column;">
          <strong>${booking.userName || 'Customer'}</strong>
          <span style="font-size:0.75rem;color:var(--text-muted);">${booking.userEmail}</span>
        </div>
      </td>
      <td>${booking.carName}</td>
      <td>
        <span style="font-size:0.85rem;">${formatDateDisplay(booking.startDate)} to ${formatDateDisplay(booking.endDate)}</span><br>
        <span style="font-size:0.75rem;color:var(--text-muted);">${booking.totalDays} Days</span>
      </td>
      <td><strong>$${booking.totalPrice}</strong></td>
      <td><span class="badge badge-${booking.paymentStatus.toLowerCase()}">${booking.paymentStatus}</span></td>
      <td><span class="badge badge-${booking.status.toLowerCase()}">${booking.status}</span></td>
      <td>${actionButtons}</td>
    `;

    // Hook listeners
    row.querySelectorAll(".admin-action-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const targetBtn = e.currentTarget;
        const bId = targetBtn.getAttribute("data-id");
        
        if (targetBtn.classList.contains("confirm")) {
          updateBookingStatus(bId, "Confirmed");
        } else if (targetBtn.classList.contains("cancel")) {
          if (confirm(`Confirm cancellation of booking ${bId}?`)) {
            updateBookingStatus(bId, "Cancelled");
          }
        } else if (targetBtn.classList.contains("pay")) {
          updateBookingPaymentStatus(bId, "Paid");
        }
        renderAdminDashboard();
      });
    });

    tbody.appendChild(row);
  });
  
  lucide.createIcons();
}

function renderAdminInventoryTable() {
  const cars = getCars();
  const searchVal = document.getElementById("admin-inventory-search").value.toLowerCase();
  const tbody = document.getElementById("admin-inventory-table-body");
  
  tbody.innerHTML = "";

  const filtered = cars.filter(c => 
    c.brand.toLowerCase().includes(searchVal) ||
    c.model.toLowerCase().includes(searchVal) ||
    c.category.toLowerCase().includes(searchVal)
  );

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary); padding: 32px;">No vehicles in fleet.</td></tr>`;
    return;
  }

  filtered.forEach(car => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${car.image}" alt="${car.brand}" style="width:50px;height:38px;border-radius:4px;object-fit:cover;border:1px solid var(--border-color);">
          <div>
            <strong>${car.brand}</strong>
            <div style="font-size:0.8rem;color:var(--text-muted);">${car.model}</div>
          </div>
        </div>
      </td>
      <td>${car.year}</td>
      <td><span class="badge" style="background-color:var(--bg-tertiary);color:var(--text-primary);border:1px solid var(--border-color);">${car.category}</span></td>
      <td><strong>$${car.price}</strong></td>
      <td>
        <span style="font-size:0.75rem;color:var(--text-muted);">Fuel:</span> <strong>${car.fuel}</strong><br>
        <span style="font-size:0.75rem;color:var(--text-muted);">Gear:</span> <strong>${car.transmission}</strong>
      </td>
      <td>
        <div style="display:flex;align-items:center;gap:4px;color:#fbbf24;font-weight:700;">
          <i data-lucide="star" style="width:12px;height:12px;fill:#fbbf24;"></i> ${car.rating.toFixed(1)}
        </div>
      </td>
      <td>
        <div style="display:flex;gap:4px;">
          <button class="btn btn-secondary btn-sm btn-edit-car" data-car-id="${car.id}" title="Edit Vehicle details"><i data-lucide="edit-3" style="width:14px;height:14px;"></i></button>
          <button class="btn btn-secondary btn-sm btn-delete-car" data-car-id="${car.id}" title="Delete Vehicle"><i data-lucide="trash-2" style="width:14px;height:14px;color:var(--danger);"></i></button>
        </div>
      </td>
    `;

    // Hook listeners
    row.querySelector(".btn-edit-car").addEventListener("click", () => {
      openCarFormModal(car);
    });
    row.querySelector(".btn-delete-car").addEventListener("click", () => {
      if (confirm(`Are you sure you want to delete the ${car.brand} ${car.model} from the fleet registry?`)) {
        deleteCar(car.id);
        renderAdminDashboard();
      }
    });

    tbody.appendChild(row);
  });

  lucide.createIcons();
}

function openCarFormModal(car = null) {
  const modal = document.getElementById("car-form-modal");
  const form = document.getElementById("admin-car-form");
  const title = document.getElementById("car-modal-title");
  const sub = document.getElementById("car-modal-subtitle");

  form.reset();

  if (car) {
    title.textContent = "Modify Vehicle Details";
    sub.textContent = `Updating registry record for the ${car.brand} ${car.model}.`;
    
    document.getElementById("car-form-id").value = car.id;
    document.getElementById("car-form-brand").value = car.brand;
    document.getElementById("car-form-model").value = car.model;
    document.getElementById("car-form-year").value = car.year;
    document.getElementById("car-form-category").value = car.category;
    document.getElementById("car-form-price").value = car.price;
    document.getElementById("car-form-fuel").value = car.fuel;
    document.getElementById("car-form-transmission").value = car.transmission;
    document.getElementById("car-form-seats").value = car.seats;
    document.getElementById("car-form-image").value = car.image;
    document.getElementById("car-form-description").value = car.description || "";
  } else {
    title.textContent = "Register New Vehicle";
    sub.textContent = "Register a premium vehicle to the RideRent fleet registry.";
    document.getElementById("car-form-id").value = "";
  }

  modal.classList.remove("hidden");
}

/* ==========================================
   GLOBAL LISTENERS & ACTIONS SETUP
   ========================================== */

function setupEventListeners() {
  // Modal Closes
  document.getElementById("btn-close-details-modal").addEventListener("click", () => {
    document.getElementById("car-details-modal").classList.add("hidden");
  });
  document.getElementById("btn-close-checkout-modal").addEventListener("click", () => {
    document.getElementById("checkout-modal").classList.add("hidden");
  });
  document.getElementById("btn-close-car-modal").addEventListener("click", () => {
    document.getElementById("car-form-modal").classList.add("hidden");
  });
  document.getElementById("btn-cancel-car-modal").addEventListener("click", () => {
    document.getElementById("car-form-modal").classList.add("hidden");
  });

  // Lookup bookings form submit
  document.getElementById("btn-lookup-bookings").addEventListener("click", renderCustomerBookings);
  document.getElementById("lookup-email-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") renderCustomerBookings();
  });

  // Admin Actions
  document.getElementById("btn-admin-add-car").addEventListener("click", () => {
    openCarFormModal(null);
  });

  // Admin Search Bars
  document.getElementById("admin-bookings-search").addEventListener("input", renderAdminDashboard);
  document.getElementById("admin-inventory-search").addEventListener("input", renderAdminDashboard);

  // Admin Tabs switching
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(tc => tc.classList.remove("active"));
      
      e.currentTarget.classList.add("active");
      const targetTabId = e.currentTarget.getAttribute("data-tab");
      document.getElementById(targetTabId).classList.add("active");
      
      activeAdminTab = targetTabId;
      renderAdminDashboard();
    });
  });

  // Reset Database CTA
  document.getElementById("btn-reset-db").addEventListener("click", () => {
    if (confirm("Reset local database? This deletes all current bookings and reverts listings to default cars.")) {
      localStorage.removeItem("riderent_cars");
      localStorage.removeItem("riderent_bookings");
      window.location.reload();
    }
  });

  // Add/Edit Car Submission
  document.getElementById("admin-car-form").addEventListener("submit", (e) => {
    e.preventDefault();
    
    const id = document.getElementById("car-form-id").value;
    const carData = {
      brand: document.getElementById("car-form-brand").value.trim(),
      model: document.getElementById("car-form-model").value.trim(),
      year: parseInt(document.getElementById("car-form-year").value),
      category: document.getElementById("car-form-category").value,
      price: parseFloat(document.getElementById("car-form-price").value),
      fuel: document.getElementById("car-form-fuel").value,
      transmission: document.getElementById("car-form-transmission").value,
      seats: parseInt(document.getElementById("car-form-seats").value),
      image: document.getElementById("car-form-image").value.trim(),
      description: document.getElementById("car-form-description").value.trim()
    };

    if (id) {
      // Edit
      carData.id = id;
      updateCar(carData);
    } else {
      // Add new
      carData.rating = 5.0; // Default brand new car rating
      addCar(carData);
    }

    document.getElementById("car-form-modal").classList.add("hidden");
    renderAdminDashboard();
  });

  // Credit Card Number Input Auto Spacer Formatting Helper
  const cardInput = document.getElementById("checkout-card-number");
  cardInput.addEventListener("input", (e) => {
    let cursor = e.target.selectionStart;
    let value = e.target.value.replace(/\D/g, ""); // Keep only numbers
    
    // Break into parts of 4
    let formatted = "";
    for (let i = 0; i < value.length && i < 16; i++) {
      if (i > 0 && i % 4 === 0) formatted += " ";
      formatted += value[i];
    }
    
    const oldLen = e.target.value.length;
    e.target.value = formatted;
    
    // Readjust cursor positioning logically
    const newLen = formatted.length;
    if (cursor === oldLen && cursor > 0) {
      e.target.setSelectionRange(newLen, newLen);
    }
  });

  // Credit Card Expiry MM/YY Auto slash formatter
  const expiryInput = document.getElementById("checkout-card-expiry");
  expiryInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 2) {
      e.target.value = value.substring(0, 2) + "/" + value.substring(2, 4);
    } else {
      e.target.value = value;
    }
  });

  // Card CVC digit blocker
  const cvcInput = document.getElementById("checkout-card-cvc");
  cvcInput.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "").substring(0, 4);
  });

  // Checkout Payment Simulated Submit
  document.getElementById("checkout-payment-form").addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("checkout-name").value;
    const email = document.getElementById("checkout-email").value;
    const cardName = document.getElementById("checkout-card-name").value;

    document.getElementById("checkout-modal").classList.add("hidden");
    processPayment(name, email, cardName, "Credit Card");
  });

  // Close transaction success dialog -> Switch to Customer Bookings view
  document.getElementById("btn-close-receipt").addEventListener("click", () => {
    document.getElementById("transaction-loading-modal").classList.add("hidden");
    switchView("bookings-view");
  });

  /* ==========================================
     AUTHENTICATION EVENT LISTENERS
     ========================================== */

  // Show Auth Modal
  document.getElementById("btn-header-login").addEventListener("click", () => {
    document.getElementById("auth-modal").classList.remove("hidden");
    document.getElementById("signin-error").classList.add("hidden");
    document.getElementById("signup-error").classList.add("hidden");
    document.getElementById("signin-form").reset();
    document.getElementById("signup-form").reset();
  });

  // Close Auth Modal
  document.getElementById("btn-close-auth-modal").addEventListener("click", () => {
    document.getElementById("auth-modal").classList.add("hidden");
    checkoutPausedCar = null;
  });

  // Header Sign Out
  document.getElementById("btn-header-logout").addEventListener("click", () => {
    logoutUser();
    currentUser = null;
    updateAuthUI();
    switchView("explore-view");
  });

  // Switch Auth Tabs
  document.querySelectorAll(".auth-tab-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".auth-tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".auth-tab-content").forEach(tc => tc.classList.remove("active"));
      
      e.currentTarget.classList.add("active");
      const targetTabId = e.currentTarget.getAttribute("data-tab");
      document.getElementById(targetTabId).classList.add("active");
    });
  });

  // Click Test Credentials
  document.querySelectorAll(".btn-test-cred").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const email = e.currentTarget.getAttribute("data-email");
      const pass = e.currentTarget.getAttribute("data-pass");
      document.getElementById("signin-email").value = email;
      document.getElementById("signin-password").value = pass;
    });
  });

  // Sign In Submit Form
  document.getElementById("signin-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("signin-email").value;
    const password = document.getElementById("signin-password").value;
    const errorEl = document.getElementById("signin-error");
    
    errorEl.classList.add("hidden");
    try {
      const result = await loginUser(email, password);
      currentUser = result.user;
      updateAuthUI();
      document.getElementById("auth-modal").classList.add("hidden");
      
      // Resume checkout if it was paused
      if (checkoutPausedCar) {
        openCheckoutModal();
        checkoutPausedCar = null;
      }
    } catch (err) {
      errorEl.textContent = err.message;
      errorEl.classList.remove("hidden");
    }
  });

  // Sign Up Submit Form
  document.getElementById("signup-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("signup-name").value;
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const confirmPass = document.getElementById("signup-confirm-password").value;
    const errorEl = document.getElementById("signup-error");
    
    errorEl.classList.add("hidden");
    if (password !== confirmPass) {
      errorEl.textContent = "Passwords do not match.";
      errorEl.classList.remove("hidden");
      return;
    }
    
    try {
      const result = await registerUser(name, email, password);
      currentUser = result.user;
      updateAuthUI();
      document.getElementById("auth-modal").classList.add("hidden");
      
      // Resume checkout if it was paused
      if (checkoutPausedCar) {
        openCheckoutModal();
        checkoutPausedCar = null;
      }
    } catch (err) {
      errorEl.textContent = err.message;
      errorEl.classList.remove("hidden");
    }
  });

  // Access Denied actions
  document.getElementById("btn-denied-login").addEventListener("click", () => {
    document.getElementById("auth-modal").classList.remove("hidden");
    // Direct signin tab active
    document.querySelectorAll(".auth-tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".auth-tab-content").forEach(tc => tc.classList.remove("active"));
    document.querySelector('.auth-tab-btn[data-tab="signin-tab"]').classList.add("active");
    document.getElementById("signin-tab").classList.add("active");
  });
  
  document.getElementById("btn-denied-home").addEventListener("click", () => {
    switchView("explore-view");
  });
}
