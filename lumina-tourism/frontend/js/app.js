// Lumina Horizons - Core Application Controller
// Handles Glassmorphic UI interactions, reactive filtering, package customization, and booking flows

(function() {
  'use strict';

  // State Management
  const state = {
    packages: [...TOURISM_DATA.packages],
    filteredPackages: [...TOURISM_DATA.packages],
    destinations: TOURISM_DATA.destinations,
    roomCategories: TOURISM_DATA.roomCategories,
    travelOptions: TOURISM_DATA.travelOptions,
    foodOptions: TOURISM_DATA.foodOptions,
    
    // Filters
    filters: {
      destination: 'all',
      duration: 'all', // 'all', '3-4', '5-6', '7-8', '9-10'
      budgetRange: 105000,
      travelType: 'all',
      foodType: 'all',
      roomCategory: 'all',
      search: ''
    },

    // Currency
    currency: 'INR',
    usdRate: 85.0, // 1 USD = 85 INR

    // Active Modal & Customizer
    activePackage: null,
    customizer: {
      packageId: null,
      selectedRoom: 'standard',
      selectedTravel: 'volvo_cab',
      selectedFood: 'cp',
      guestsCount: 2,
      startDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
    },

    // User Bookings
    bookings: JSON.parse(localStorage.getItem('lumina_bookings') || '[]')
  };

  // DOM Elements Cache
  const DOM = {
    // Navigation & Stats
    totalPackagesCount: document.getElementById('totalPackagesCount'),
    destinationsCount: document.getElementById('destinationsCount'),
    currencyToggleBtn: document.getElementById('currencyToggleBtn'),
    currencyLabel: document.getElementById('currencyLabel'),
    myBookingsBtn: document.getElementById('myBookingsBtn'),
    bookingsBadge: document.getElementById('bookingsBadge'),

    // Search & Filter Controls
    globalSearchInput: document.getElementById('globalSearchInput'),
    destinationTabsContainer: document.getElementById('destinationTabsContainer'),
    durationFilter: document.getElementById('durationFilter'),
    budgetSlider: document.getElementById('budgetSlider'),
    budgetDisplay: document.getElementById('budgetDisplay'),
    travelFilter: document.getElementById('travelFilter'),
    foodFilter: document.getElementById('foodFilter'),
    roomFilter: document.getElementById('roomFilter'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    resultsCount: document.getElementById('resultsCount'),

    // Package Grid
    packagesContainer: document.getElementById('packagesContainer'),
    emptyStateContainer: document.getElementById('emptyStateContainer'),

    // Modals
    packageDetailModal: document.getElementById('packageDetailModal'),
    packageModalCloseBtn: document.getElementById('packageModalCloseBtn'),
    packageModalContent: document.getElementById('packageModalContent'),

    bookingSuccessModal: document.getElementById('bookingSuccessModal'),
    bookingSuccessCloseBtn: document.getElementById('bookingSuccessCloseBtn'),
    bookingSuccessSummary: document.getElementById('bookingSuccessSummary'),

    myBookingsModal: document.getElementById('myBookingsModal'),
    myBookingsCloseBtn: document.getElementById('myBookingsCloseBtn'),
    myBookingsList: document.getElementById('myBookingsList'),

    // Toast Container
    toastContainer: document.getElementById('toastContainer')
  };

  // Helper: Currency Formatter
  function formatMoney(amountInINR) {
    if (state.currency === 'USD') {
      const usd = Math.round(amountInINR / state.usdRate);
      return `$${usd.toLocaleString('en-US')}`;
    }
    return `₹${Number(amountInINR).toLocaleString('en-IN')}`;
  }

  // Toast Notification
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `glass-card p-4 flex items-center gap-3 border shadow-xl animate-fade-in text-sm font-medium z-50 ${
      type === 'success' ? 'border-emerald-500/50 bg-emerald-950/80 text-emerald-200' :
      type === 'warning' ? 'border-amber-500/50 bg-amber-950/80 text-amber-200' :
      'border-cyan-500/50 bg-slate-900/90 text-cyan-200'
    }`;
    toast.innerHTML = `
      <div class="w-2.5 h-2.5 rounded-full ${type === 'success' ? 'bg-emerald-400' : 'bg-cyan-400'} animate-pulse"></div>
      <div class="flex-1">${message}</div>
    `;
    DOM.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 3800);
  }

  // Filter Engine
  function applyFilters() {
    const { destination, duration, budgetRange, travelType, foodType, roomCategory, search } = state.filters;

    state.filteredPackages = state.packages.filter(pkg => {
      // 1. Destination
      if (destination !== 'all' && pkg.destinationId !== destination) {
        return false;
      }

      // 2. Duration Days
      if (duration !== 'all') {
        const [min, max] = duration.split('-').map(Number);
        if (pkg.durationDays < min || pkg.durationDays > max) {
          return false;
        }
      }

      // 3. Budget Range
      if (pkg.basePrice > budgetRange) {
        return false;
      }

      // 4. Search text (matches title, description, or inclusions)
      if (search.trim()) {
        const query = search.toLowerCase();
        const matchesTitle = pkg.title.toLowerCase().includes(query);
        const matchesDesc = pkg.description.toLowerCase().includes(query);
        const matchesDest = pkg.destinationId.toLowerCase().includes(query);
        const matchesInclusions = pkg.inclusions.some(inc => inc.toLowerCase().includes(query));
        if (!matchesTitle && !matchesDesc && !matchesDest && !matchesInclusions) {
          return false;
        }
      }

      return true;
    });

    renderPackagesGrid();
    updateFilterStats();
  }

  function updateFilterStats() {
    DOM.resultsCount.innerText = `Showing ${state.filteredPackages.length} of ${state.packages.length} curated packages`;
    DOM.budgetDisplay.innerText = formatMoney(state.filters.budgetRange);
    DOM.bookingsBadge.innerText = state.bookings.length;
    DOM.bookingsBadge.style.display = state.bookings.length > 0 ? 'inline-flex' : 'none';
  }

  // Render Packages Cards
  function renderPackagesGrid() {
    DOM.packagesContainer.innerHTML = '';

    if (state.filteredPackages.length === 0) {
      DOM.emptyStateContainer.classList.remove('hidden');
      return;
    }
    DOM.emptyStateContainer.classList.add('hidden');

    state.filteredPackages.forEach(pkg => {
      const dest = state.destinations.find(d => d.id === pkg.destinationId);
      const destName = dest ? dest.name.split(' ')[0] : pkg.destinationId;

      // Color Theme according to destination
      const destColorClass = 
        pkg.destinationId === 'ooty' ? 'text-emerald-400 border-emerald-500/30' :
        pkg.destinationId === 'goa' ? 'text-cyan-400 border-cyan-500/30' :
        'text-purple-400 border-purple-500/30';

      const card = document.createElement('div');
      card.className = 'glass-card flex flex-col justify-between group hover:border-slate-300/40';
      card.innerHTML = `
        <div class="relative overflow-hidden aspect-[16/10]">
          <img src="${pkg.heroImage}" alt="${pkg.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
          
          <!-- Badges -->
          <div class="absolute top-3 left-3 flex flex-wrap gap-2">
            <span class="glass-badge ${pkg.destinationId === 'ooty' ? 'glass-badge-emerald' : pkg.destinationId === 'goa' ? 'glass-badge-cyan' : 'glass-badge-purple'}">
              <i class="lucide-map-pin w-3.5 h-3.5"></i> ${destName}
            </span>
            <span class="glass-badge bg-black/50 text-amber-300 border-amber-400/30">
              <i class="lucide-sparkles w-3.5 h-3.5"></i> ${pkg.tag}
            </span>
          </div>

          <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-300">
            <span class="flex items-center gap-1.5 font-medium px-2 py-1 rounded bg-black/50 backdrop-blur-md">
              <i class="lucide-clock w-3.5 h-3.5 text-cyan-400"></i> ${pkg.durationDays} Days / ${pkg.durationNights} Nights
            </span>
            <span class="flex items-center gap-1 font-semibold text-amber-300 px-2 py-1 rounded bg-black/50 backdrop-blur-md">
              ★ ${pkg.rating} <span class="text-slate-400 font-normal">(${pkg.reviewsCount})</span>
            </span>
          </div>
        </div>

        <!-- Body -->
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1 mb-2">
              ${pkg.title}
            </h3>
            <p class="text-xs text-slate-300/90 line-clamp-2 mb-4 leading-relaxed">
              ${pkg.description}
            </p>

            <!-- Key Features / Inclusions -->
            <div class="space-y-1.5 mb-4 text-xs text-slate-300">
              ${pkg.inclusions.slice(0, 3).map(inc => `
                <div class="flex items-center gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                  <span class="truncate">${inc}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Bottom Price & CTA -->
          <div class="pt-4 border-t border-white/10 flex items-center justify-between">
            <div>
              <span class="text-[11px] uppercase tracking-wider text-slate-400 block">Starting From</span>
              <div class="flex items-baseline gap-1">
                <span class="text-xl font-extrabold text-white tracking-tight">${formatMoney(pkg.basePrice)}</span>
                <span class="text-[10px] text-slate-400">/ person</span>
              </div>
            </div>

            <div class="flex gap-2">
              <button data-package-id="${pkg.id}" class="view-details-btn glass-btn py-2 px-3.5 text-xs text-white hover:text-cyan-200">
                View & Plan
                <i class="lucide-arrow-right w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
        </div>
      `;

      DOM.packagesContainer.appendChild(card);
    });

    // Attach click listeners to view detail buttons
    document.querySelectorAll('.view-details-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pkgId = e.currentTarget.getAttribute('data-package-id');
        openPackageDetailModal(pkgId);
      });
    });

    // Re-initialize Lucide icons dynamically if available
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Open & Render Package Detail & Customizer Modal
  function openPackageDetailModal(packageId) {
    const pkg = state.packages.find(p => p.id === packageId);
    if (!pkg) return;

    state.activePackage = pkg;
    state.customizer.packageId = pkg.id;
    state.customizer.selectedRoom = 'standard';
    state.customizer.selectedTravel = 'volvo_cab';
    state.customizer.selectedFood = 'cp';
    state.customizer.guestsCount = 2;

    const dest = state.destinations.find(d => d.id === pkg.destinationId);

    DOM.packageModalContent.innerHTML = `
      <!-- Modal Header -->
      <div class="relative p-6 sm:p-8 border-b border-white/10 bg-gradient-to-r from-slate-900/90 to-slate-950/90">
        <div class="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div class="flex items-center gap-2">
            <span class="glass-badge ${pkg.destinationId === 'ooty' ? 'glass-badge-emerald' : pkg.destinationId === 'goa' ? 'glass-badge-cyan' : 'glass-badge-purple'}">
              <i class="lucide-map-pin w-3.5 h-3.5"></i> ${dest.name}
            </span>
            <span class="glass-badge bg-black/40 text-amber-300 border-amber-400/30">
              <i class="lucide-clock w-3.5 h-3.5"></i> ${pkg.durationDays} Days / ${pkg.durationNights} Nights
            </span>
            <span class="glass-badge bg-cyan-950/60 text-cyan-300 border-cyan-400/40">
              ★ ${pkg.rating} (${pkg.reviewsCount} verified traveler reviews)
            </span>
          </div>
          <div class="text-right">
            <span class="text-xs text-slate-400 block">Base Price</span>
            <span class="text-2xl font-black text-cyan-400">${formatMoney(pkg.basePrice)}</span>
            <span class="text-xs text-slate-400">/ adult</span>
          </div>
        </div>

        <h2 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">${pkg.title}</h2>
        <p class="text-sm text-slate-300 max-w-3xl leading-relaxed">${pkg.description}</p>
      </div>

      <!-- Main Modal Grid: Left Details & Right Customizer/Price Calculator -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
        
        <!-- Left Column: Gallery, Inclusions, Itinerary (7 Cols) -->
        <div class="lg:col-span-7 space-y-6">
          
          <!-- Image Gallery Banner -->
          <div class="grid grid-cols-3 gap-3 rounded-xl overflow-hidden aspect-[21/9]">
            <img src="${pkg.gallery[0] || pkg.heroImage}" alt="Gallery 1" class="w-full h-full object-cover col-span-2 hover:opacity-95 transition-opacity" />
            <div class="grid grid-rows-2 gap-3 h-full">
              <img src="${pkg.gallery[1] || pkg.heroImage}" alt="Gallery 2" class="w-full h-full object-cover hover:opacity-95 transition-opacity" />
              <img src="${pkg.gallery[2] || pkg.heroImage}" alt="Gallery 3" class="w-full h-full object-cover hover:opacity-95 transition-opacity" />
            </div>
          </div>

          <!-- Package Highlights & Inclusions -->
          <div class="glass-panel p-5">
            <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <i class="lucide-check-circle-2 text-emerald-400 w-4 h-4"></i> Curated Package Inclusions
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-200">
              ${pkg.inclusions.map(inc => `
                <div class="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/5">
                  <span class="text-emerald-400 font-bold">✓</span>
                  <span>${inc}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Day-by-Day Detailed Itinerary -->
          <div class="glass-panel p-5">
            <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <i class="lucide-calendar-days text-cyan-400 w-4 h-4"></i> Day-by-Day Journey Itinerary
            </h4>
            <div class="space-y-4">
              ${pkg.itinerary.map(item => `
                <div class="timeline-item">
                  <div class="timeline-dot"></div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block">Day ${item.day}</span>
                  <h5 class="text-sm font-bold text-white mb-1">${item.title}</h5>
                  <p class="text-xs text-slate-300 leading-relaxed">${item.details}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Right Column: Interactive Customization & Live Cost Calculator (5 Cols) -->
        <div class="lg:col-span-5 space-y-6">
          <div class="glass-panel p-6 border-cyan-500/30 shadow-2xl relative sticky top-6">
            
            <div class="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <h3 class="text-base font-bold text-white flex items-center gap-2">
                <i class="lucide-sliders text-cyan-400 w-5 h-5"></i> Customize Your Tour
              </h3>
              <span class="glass-badge glass-badge-cyan text-xs">Live Pricing</span>
            </div>

            <!-- Customizer Controls -->
            <div class="space-y-4 text-xs">
              
              <!-- 1. Room Category Selection -->
              <div>
                <label class="font-bold text-slate-200 block mb-1.5 flex items-center justify-between">
                  <span>1. Select Room Category</span>
                  <span id="selectedRoomBadge" class="text-cyan-400 font-normal">Cozy & Essential</span>
                </label>
                <select id="modalRoomSelect" class="glass-input w-full text-xs">
                  ${state.roomCategories.map(room => `
                    <option value="${room.id}" ${room.id === state.customizer.selectedRoom ? 'selected' : ''}>
                      ${room.name} (${room.badge}) - ${room.priceMultiplier === 1 ? 'Standard' : `+${Math.round((room.priceMultiplier - 1) * 100)}%`}
                    </option>
                  `).join('')}
                </select>
                <p id="modalRoomDesc" class="text-[11px] text-slate-400 mt-1 italic leading-tight">
                  ${state.roomCategories[0].description}
                </p>
              </div>

              <!-- 2. Travelling Mode Selection -->
              <div>
                <label class="font-bold text-slate-200 block mb-1.5 flex items-center justify-between">
                  <span>2. Travelling Mode</span>
                  <span id="selectedTravelBadge" class="text-emerald-400 font-normal">Included</span>
                </label>
                <select id="modalTravelSelect" class="glass-input w-full text-xs">
                  ${state.travelOptions.map(t => `
                    <option value="${t.id}" ${t.id === state.customizer.selectedTravel ? 'selected' : ''}>
                      ${t.name} (${t.priceDiff === 0 ? 'Standard Included' : `+${formatMoney(t.priceDiff)}/person`})
                    </option>
                  `).join('')}
                </select>
                <p id="modalTravelDesc" class="text-[11px] text-slate-400 mt-1 italic leading-tight">
                  ${state.travelOptions[0].description}
                </p>
              </div>

              <!-- 3. Food Option Selection -->
              <div>
                <label class="font-bold text-slate-200 block mb-1.5 flex items-center justify-between">
                  <span>3. Dining & Meal Plan</span>
                  <span id="selectedFoodBadge" class="text-amber-400 font-normal">+${formatMoney(state.foodOptions[1].pricePerDay)}/day</span>
                </label>
                <select id="modalFoodSelect" class="glass-input w-full text-xs">
                  ${state.foodOptions.map(f => `
                    <option value="${f.id}" ${f.id === state.customizer.selectedFood ? 'selected' : ''}>
                      ${f.name} (${f.pricePerDay === 0 ? 'EP - Free' : `+${formatMoney(f.pricePerDay)}/day`})
                    </option>
                  `).join('')}
                </select>
                <p id="modalFoodDesc" class="text-[11px] text-slate-400 mt-1 italic leading-tight">
                  ${state.foodOptions[1].description}
                </p>
              </div>

              <!-- 4. Guests & Date Picker -->
              <div class="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label class="font-bold text-slate-200 block mb-1">Guests / Travelers</label>
                  <div class="flex items-center glass-input justify-between p-1">
                    <button id="decrementGuestBtn" type="button" class="w-7 h-7 rounded bg-white/10 hover:bg-white/20 font-bold text-white flex items-center justify-center">-</button>
                    <span id="guestCountDisplay" class="font-bold text-white px-2">2 Adults</span>
                    <button id="incrementGuestBtn" type="button" class="w-7 h-7 rounded bg-white/10 hover:bg-white/20 font-bold text-white flex items-center justify-center">+</button>
                  </div>
                </div>

                <div>
                  <label class="font-bold text-slate-200 block mb-1">Departure Date</label>
                  <input type="date" id="modalStartDateInput" class="glass-input w-full text-xs text-white" value="${state.customizer.startDate}" min="${new Date().toISOString().split('T')[0]}" />
                </div>
              </div>

              <!-- Live Cost Breakdown Card -->
              <div class="p-4 rounded-xl bg-slate-950/70 border border-white/10 space-y-2 mt-4">
                <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/10 pb-1.5 flex justify-between">
                  <span>Price Calculation Breakdown</span>
                  <span id="calcDurationTag" class="text-cyan-400">${pkg.durationDays} Days Tour</span>
                </div>

                <div class="flex justify-between text-slate-300 text-xs">
                  <span>Base Package & Room:</span>
                  <span id="calcRoomSubtotal" class="font-semibold text-white">₹0</span>
                </div>
                <div class="flex justify-between text-slate-300 text-xs">
                  <span>Travel & Transit Upgrade:</span>
                  <span id="calcTravelSubtotal" class="font-semibold text-white">₹0</span>
                </div>
                <div class="flex justify-between text-slate-300 text-xs">
                  <span>Gourmet Meal Plan:</span>
                  <span id="calcFoodSubtotal" class="font-semibold text-white">₹0</span>
                </div>
                <div class="flex justify-between text-slate-300 text-xs">
                  <span>Applicable GST & Tourism Taxes:</span>
                  <span class="text-emerald-400 font-semibold">Included (0% Hidden)</span>
                </div>

                <div class="pt-3 border-t border-white/10 flex items-baseline justify-between">
                  <div>
                    <span class="text-xs text-slate-400 block font-medium">Grand Total (<span id="calcGuestsLabel">2 Guests</span>):</span>
                    <span id="calcGrandTotal" class="text-2xl font-black text-cyan-300">₹0</span>
                  </div>
                  <div class="text-right">
                    <span class="text-[10px] text-slate-400 block">Per Person:</span>
                    <span id="calcPerPersonTotal" class="text-xs font-bold text-slate-200">₹0</span>
                  </div>
                </div>
              </div>

              <!-- Booking CTA Button -->
              <button id="modalBookNowBtn" type="button" class="glass-btn glass-btn-primary w-full py-3.5 text-sm font-extrabold uppercase tracking-wider mt-2">
                <i class="lucide-sparkles w-4 h-4"></i> Confirm & Book Voyage
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Show Modal
    DOM.packageDetailModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Hook Customizer Events
    setupCustomizerListeners();
    recalculateActivePrice();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function setupCustomizerListeners() {
    const roomSelect = document.getElementById('modalRoomSelect');
    const travelSelect = document.getElementById('modalTravelSelect');
    const foodSelect = document.getElementById('modalFoodSelect');
    const decBtn = document.getElementById('decrementGuestBtn');
    const incBtn = document.getElementById('incrementGuestBtn');
    const dateInput = document.getElementById('modalStartDateInput');
    const bookBtn = document.getElementById('modalBookNowBtn');

    if (roomSelect) {
      roomSelect.addEventListener('change', (e) => {
        state.customizer.selectedRoom = e.target.value;
        const roomObj = state.roomCategories.find(r => r.id === e.target.value);
        if (roomObj) {
          document.getElementById('modalRoomDesc').innerText = roomObj.description;
          document.getElementById('selectedRoomBadge').innerText = roomObj.badge;
        }
        recalculateActivePrice();
      });
    }

    if (travelSelect) {
      travelSelect.addEventListener('change', (e) => {
        state.customizer.selectedTravel = e.target.value;
        const travelObj = state.travelOptions.find(t => t.id === e.target.value);
        if (travelObj) {
          document.getElementById('modalTravelDesc').innerText = travelObj.description;
          document.getElementById('selectedTravelBadge').innerText = travelObj.priceDiff === 0 ? 'Standard Included' : `+${formatMoney(travelObj.priceDiff)}`;
        }
        recalculateActivePrice();
      });
    }

    if (foodSelect) {
      foodSelect.addEventListener('change', (e) => {
        state.customizer.selectedFood = e.target.value;
        const foodObj = state.foodOptions.find(f => f.id === e.target.value);
        if (foodObj) {
          document.getElementById('modalFoodDesc').innerText = foodObj.description;
          document.getElementById('selectedFoodBadge').innerText = foodObj.pricePerDay === 0 ? 'EP - Free' : `+${formatMoney(foodObj.pricePerDay)}/day`;
        }
        recalculateActivePrice();
      });
    }

    if (decBtn && incBtn) {
      decBtn.addEventListener('click', () => {
        if (state.customizer.guestsCount > 1) {
          state.customizer.guestsCount--;
          document.getElementById('guestCountDisplay').innerText = `${state.customizer.guestsCount} Adult${state.customizer.guestsCount > 1 ? 's' : ''}`;
          recalculateActivePrice();
        }
      });

      incBtn.addEventListener('click', () => {
        if (state.customizer.guestsCount < 12) {
          state.customizer.guestsCount++;
          document.getElementById('guestCountDisplay').innerText = `${state.customizer.guestsCount} Adults`;
          recalculateActivePrice();
        }
      });
    }

    if (dateInput) {
      dateInput.addEventListener('change', (e) => {
        state.customizer.startDate = e.target.value;
      });
    }

    if (bookBtn) {
      bookBtn.addEventListener('click', () => {
        executeBooking();
      });
    }
  }

  // Calculate Price Dynamically
  function recalculateActivePrice() {
    if (!state.activePackage) return;

    const pkg = state.activePackage;
    const room = state.roomCategories.find(r => r.id === state.customizer.selectedRoom) || state.roomCategories[0];
    const travel = state.travelOptions.find(t => t.id === state.customizer.selectedTravel) || state.travelOptions[0];
    const food = state.foodOptions.find(f => f.id === state.customizer.selectedFood) || state.foodOptions[0];
    const guests = state.customizer.guestsCount;
    const days = pkg.durationDays;

    // Subtotals per adult
    const roomPerPerson = Math.round(pkg.basePrice * room.priceMultiplier);
    const travelPerPerson = travel.priceDiff;
    const foodPerPerson = food.pricePerDay * days;

    const perPersonTotal = roomPerPerson + travelPerPerson + foodPerPerson;
    const grandTotal = perPersonTotal * guests;

    // Update DOM breakdown
    const roomEl = document.getElementById('calcRoomSubtotal');
    const travelEl = document.getElementById('calcTravelSubtotal');
    const foodEl = document.getElementById('calcFoodSubtotal');
    const grandEl = document.getElementById('calcGrandTotal');
    const perPersonEl = document.getElementById('calcPerPersonTotal');
    const guestsLabel = document.getElementById('calcGuestsLabel');

    if (roomEl) roomEl.innerText = formatMoney(roomPerPerson * guests);
    if (travelEl) travelEl.innerText = travelPerPerson > 0 ? formatMoney(travelPerPerson * guests) : 'Included';
    if (foodEl) foodEl.innerText = foodPerPerson > 0 ? formatMoney(foodPerPerson * guests) : 'EP (Included)';
    if (grandEl) grandEl.innerText = formatMoney(grandTotal);
    if (perPersonEl) perPersonEl.innerText = formatMoney(perPersonTotal);
    if (guestsLabel) guestsLabel.innerText = `${guests} Traveler${guests > 1 ? 's' : ''}`;

    return {
      perPersonTotal,
      grandTotal,
      room,
      travel,
      food,
      guests
    };
  }

  // Execute Booking Confirmation
  function executeBooking() {
    const calc = recalculateActivePrice();
    const pkg = state.activePackage;

    const bookingRecord = {
      bookingId: 'LUM-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toISOString(),
      packageId: pkg.id,
      packageTitle: pkg.title,
      destinationId: pkg.destinationId,
      durationDays: pkg.durationDays,
      durationNights: pkg.durationNights,
      startDate: state.customizer.startDate,
      guests: calc.guests,
      roomCategory: calc.room.name,
      travelMode: calc.travel.name,
      foodPlan: calc.food.name,
      totalAmountINR: calc.grandTotal,
      status: 'Confirmed & Guaranteed'
    };

    // Store Booking locally
    state.bookings.unshift(bookingRecord);
    localStorage.setItem('lumina_bookings', JSON.stringify(state.bookings));

    // Try posting to backend server if running
    fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingRecord)
    }).catch(() => {
      // Offline fallback works seamlessly with localStorage
    });

    // Close Detail Modal & Open Success Modal
    closePackageDetailModal();
    openBookingSuccessModal(bookingRecord);
    updateFilterStats();
    showToast(`Booking Successful! Ref #${bookingRecord.bookingId}`, 'success');
  }

  function closePackageDetailModal() {
    DOM.packageDetailModal.classList.add('hidden');
    document.body.style.overflow = '';
    state.activePackage = null;
  }

  function openBookingSuccessModal(booking) {
    DOM.bookingSuccessSummary.innerHTML = `
      <div class="text-center pb-4 border-b border-white/10">
        <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
          <i class="lucide-check-check w-8 h-8"></i>
        </div>
        <span class="glass-badge glass-badge-emerald text-xs mb-2">Booking Confirmed</span>
        <h3 class="text-xl font-bold text-white">${booking.packageTitle}</h3>
        <p class="text-xs text-slate-400 mt-1">Booking Reference: <span class="font-mono text-cyan-300 font-bold">${booking.bookingId}</span></p>
      </div>

      <div class="space-y-3 text-xs pt-2">
        <div class="flex justify-between py-1.5 border-b border-white/5">
          <span class="text-slate-400">Departure Date:</span>
          <span class="font-semibold text-white">${booking.startDate}</span>
        </div>
        <div class="flex justify-between py-1.5 border-b border-white/5">
          <span class="text-slate-400">Total Travelers:</span>
          <span class="font-semibold text-white">${booking.guests} Adults</span>
        </div>
        <div class="flex justify-between py-1.5 border-b border-white/5">
          <span class="text-slate-400">Room Category:</span>
          <span class="font-semibold text-cyan-300">${booking.roomCategory}</span>
        </div>
        <div class="flex justify-between py-1.5 border-b border-white/5">
          <span class="text-slate-400">Travel Transit Mode:</span>
          <span class="font-semibold text-white">${booking.travelMode}</span>
        </div>
        <div class="flex justify-between py-1.5 border-b border-white/5">
          <span class="text-slate-400">Meal Plan:</span>
          <span class="font-semibold text-white">${booking.foodPlan}</span>
        </div>
        <div class="flex justify-between py-2 border-t border-white/10 text-sm">
          <span class="font-bold text-slate-200">Total Paid (All Inclusive):</span>
          <span class="font-black text-emerald-400">${formatMoney(booking.totalAmountINR)}</span>
        </div>
      </div>

      <div class="pt-4 flex gap-3">
        <button onclick="window.print()" class="glass-btn flex-1 text-xs">
          <i class="lucide-printer w-3.5 h-3.5"></i> Print Itinerary
        </button>
        <button id="successDoneBtn" class="glass-btn glass-btn-primary flex-1 text-xs">
          Done
        </button>
      </div>
    `;

    DOM.bookingSuccessModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    document.getElementById('successDoneBtn').addEventListener('click', () => {
      DOM.bookingSuccessModal.classList.add('hidden');
      document.body.style.overflow = '';
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Render "My Bookings" Drawer
  function openMyBookingsModal() {
    DOM.myBookingsList.innerHTML = '';

    if (state.bookings.length === 0) {
      DOM.myBookingsList.innerHTML = `
        <div class="text-center py-12 text-slate-400 text-sm">
          <i class="lucide-calendar-x w-10 h-10 mx-auto mb-2 text-slate-500"></i>
          <p>No bookings yet.</p>
          <p class="text-xs text-slate-500 mt-1">Explore our 24 luxury tour packages and plan your dream escape!</p>
        </div>
      `;
    } else {
      state.bookings.forEach(b => {
        const item = document.createElement('div');
        item.className = 'glass-card p-4 space-y-2 text-xs border border-white/10';
        item.innerHTML = `
          <div class="flex justify-between items-start">
            <div>
              <span class="font-mono text-[11px] text-cyan-400 font-bold">${b.bookingId}</span>
              <h4 class="text-sm font-bold text-white mt-0.5">${b.packageTitle}</h4>
            </div>
            <span class="glass-badge glass-badge-emerald text-[10px]">${b.status}</span>
          </div>

          <div class="grid grid-cols-2 gap-2 text-slate-300 pt-1">
            <div><span class="text-slate-400">Date:</span> ${b.startDate}</div>
            <div><span class="text-slate-400">Guests:</span> ${b.guests} Persons</div>
            <div><span class="text-slate-400">Room:</span> ${b.roomCategory}</div>
            <div><span class="text-slate-400">Total:</span> <span class="font-bold text-cyan-300">${formatMoney(b.totalAmountINR)}</span></div>
          </div>
        `;
        DOM.myBookingsList.appendChild(item);
      });
    }

    DOM.myBookingsModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Setup Global Event Listeners
  function initListeners() {
    // Currency Toggle
    DOM.currencyToggleBtn.addEventListener('click', () => {
      state.currency = state.currency === 'INR' ? 'USD' : 'INR';
      DOM.currencyLabel.innerText = state.currency === 'INR' ? 'INR (₹)' : 'USD ($)';
      renderPackagesGrid();
      updateFilterStats();
      showToast(`Switched currency to ${state.currency}`, 'info');
    });

    // Destination Tabs
    document.querySelectorAll('.destination-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        document.querySelectorAll('.destination-tab').forEach(t => t.classList.remove('active'));
        e.currentTarget.classList.add('active');
        state.filters.destination = e.currentTarget.getAttribute('data-destination');
        applyFilters();
      });
    });

    // Duration Filter
    DOM.durationFilter.addEventListener('change', (e) => {
      state.filters.duration = e.target.value;
      applyFilters();
    });

    // Budget Slider
    DOM.budgetSlider.addEventListener('input', (e) => {
      state.filters.budgetRange = Number(e.target.value);
      applyFilters();
    });

    // Travel Filter
    DOM.travelFilter.addEventListener('change', (e) => {
      state.filters.travelType = e.target.value;
      applyFilters();
    });

    // Food Filter
    DOM.foodFilter.addEventListener('change', (e) => {
      state.filters.foodType = e.target.value;
      applyFilters();
    });

    // Room Filter
    DOM.roomFilter.addEventListener('change', (e) => {
      state.filters.roomCategory = e.target.value;
      applyFilters();
    });

    // Search Input
    DOM.globalSearchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      applyFilters();
    });

    // Reset Filters
    DOM.resetFiltersBtn.addEventListener('click', () => {
      state.filters.destination = 'all';
      state.filters.duration = 'all';
      state.filters.budgetRange = 105000;
      state.filters.travelType = 'all';
      state.filters.foodType = 'all';
      state.filters.roomCategory = 'all';
      state.filters.search = '';

      DOM.durationFilter.value = 'all';
      DOM.budgetSlider.value = 105000;
      DOM.travelFilter.value = 'all';
      DOM.foodFilter.value = 'all';
      DOM.roomFilter.value = 'all';
      DOM.globalSearchInput.value = '';

      document.querySelectorAll('.destination-tab').forEach(t => {
        t.classList.toggle('active', t.getAttribute('data-destination') === 'all');
      });

      applyFilters();
      showToast('Filters reset to default', 'info');
    });

    // Modal Close Buttons
    DOM.packageModalCloseBtn.addEventListener('click', closePackageDetailModal);
    DOM.packageDetailModal.addEventListener('click', (e) => {
      if (e.target === DOM.packageDetailModal) closePackageDetailModal();
    });

    DOM.bookingSuccessCloseBtn.addEventListener('click', () => {
      DOM.bookingSuccessModal.classList.add('hidden');
      document.body.style.overflow = '';
    });

    DOM.myBookingsBtn.addEventListener('click', openMyBookingsModal);
    DOM.myBookingsCloseBtn.addEventListener('click', () => {
      DOM.myBookingsModal.classList.add('hidden');
      document.body.style.overflow = '';
    });

    // Escape Key Support
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closePackageDetailModal();
        DOM.bookingSuccessModal.classList.add('hidden');
        DOM.myBookingsModal.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });

    // Contact / Inquiry Form Handler
    const inquiryForm = document.getElementById('inquiryForm');
    if (inquiryForm) {
      inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('inquiryName').value;
        const phone = document.getElementById('inquiryPhone').value;
        const msg = document.getElementById('inquiryMessage').value;

        showToast(`Thank you ${name}! Our personal travel concierge will call you at ${phone} shortly.`, 'success');
        inquiryForm.reset();
      });
    }
  }

  // Initial Load
  function init() {
    DOM.totalPackagesCount.innerText = state.packages.length;
    DOM.destinationsCount.innerText = state.destinations.length;
    initListeners();
    applyFilters();
  }

  // Start app when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
