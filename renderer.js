// Global state management
let currentFilteredRestaurants = [];
let dbRestaurants = [];
let bookmarks = [];
let localReviews = {}; // Store reviews added by user locally, keyed by restaurantId
let activeTab = 'roulette';

// Roulette Animation Variables
let isSpinning = false;
let currentRotationAngle = 0; // in radians
let spinVelocity = 0;
const canvas = document.getElementById('wheel-canvas');
const ctx = canvas.getContext('2d');
let spinResultRestaurant = null;

// HTML Elements
const priceSlider = document.getElementById('price-slider');
const priceSliderVal = document.getElementById('price-slider-val');
const matchingCountEl = document.getElementById('matching-count');
const spinButton = document.getElementById('spin-button');
const soundToggle = document.getElementById('sound-toggle');
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const favoritesCountBadge = document.getElementById('favorites-count');

// Audio Context for Web Audio API synthesis (no asset dependency)
let audioCtx = null;

// Segment colors for the roulette wheel
const WHEEL_COLORS_DARK = [
  '#8d0029', // KU Crimson
  '#1e293b', // Deep Slate
  '#eaaa00', // KU Gold
  '#111827', // Charcoal
  '#a31d44', // Crimson Light
  '#374151'  // Cool Grey
];

const WHEEL_COLORS_LIGHT = [
  '#8d0029', // KU Crimson
  '#f1f5f9', // Soft White Slate
  '#f5c330', // Warm Yellow Gold
  '#e2e8f0', // Light Gray
  '#a31d44', // Crimson Light
  '#cbd5e1'  // Medium Gray
];

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
  // 1. Load data from restaurants.js
  if (typeof RESTAURANTS !== 'undefined') {
    dbRestaurants = RESTAURANTS;
  } else {
    console.error("Restaurant database RESTAURANTS not loaded!");
    dbRestaurants = [];
  }

  // 2. Initialize Lucide icons
  lucide.createIcons();

  // 3. Load Bookmarks & Reviews from LocalStorage
  loadLocalStorage();

  // 4. Initialize Filters and matching counts
  updateFilters();

  // 5. Setup Event Listeners
  setupEventListeners();

  // 6. Initial render of lists
  renderAllRestaurantsGrid();
  renderFavoritesGrid();

  // 7. Initial Wheel Draw
  drawWheel();
});

// Load Bookmarks and Reviews from Local Storage
function loadLocalStorage() {
  const savedBookmarks = localStorage.getItem('ku_bookmarks');
  if (savedBookmarks) {
    bookmarks = JSON.parse(savedBookmarks);
  } else {
    bookmarks = [];
  }
  updateFavoritesBadge();

  const savedReviews = localStorage.getItem('ku_reviews');
  if (savedReviews) {
    localReviews = JSON.parse(savedReviews);
  } else {
    localReviews = {};
  }

  const savedTheme = localStorage.getItem('ku_theme');
  if (savedTheme === 'light') {
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light-mode');
    updateThemeToggleUI('light');
  } else {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    updateThemeToggleUI('dark');
  }
}

// Save Bookmarks to Local Storage
function saveBookmarks() {
  localStorage.setItem('ku_bookmarks', JSON.stringify(bookmarks));
  updateFavoritesBadge();
}

// Save Reviews to Local Storage
function saveReviews() {
  localStorage.setItem('ku_reviews', JSON.stringify(localReviews));
}

// Update Favorites Badge count
function updateFavoritesBadge() {
  favoritesCountBadge.textContent = bookmarks.length;
}

// Setup Event Listeners
function setupEventListeners() {
  // Navigation Tabs switching
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // Price Slider slider real-time label update
  priceSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    if (val >= 21000) {
      priceSliderVal.textContent = "상관없음";
    } else {
      priceSliderVal.textContent = `${val.toLocaleString()}원 이하`;
    }
    updateFilters();
  });

  // Category Checkboxes changes
  document.querySelectorAll('input[name="category"]').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      updateFilters();
    });
  });

  // Spin Button
  spinButton.addEventListener('click', () => {
    if (!isSpinning && currentFilteredRestaurants.length > 0) {
      spinWheel();
    }
  });

  // Theme Toggle Button
  themeToggleBtn.addEventListener('click', toggleTheme);

  // Result Like (Heart) Button
  document.getElementById('res-like-btn').addEventListener('click', () => {
    if (spinResultRestaurant) {
      toggleBookmark(spinResultRestaurant.id);
      updateResultLikeButton(spinResultRestaurant.id);
      renderFavoritesGrid();
    }
  });

  // Add Review Form Submission
  document.getElementById('add-review-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!spinResultRestaurant) return;

    const authorInput = document.getElementById('review-author');
    const ratingSelect = document.getElementById('review-rating');
    const commentInput = document.getElementById('review-comment');

    const newReview = {
      author: authorInput.value.trim() || "익명호랑이",
      rating: parseFloat(ratingSelect.value),
      comment: commentInput.value.trim(),
      date: new Date().toLocaleDateString('ko-KR')
    };

    // Store in state
    if (!localReviews[spinResultRestaurant.id]) {
      localReviews[spinResultRestaurant.id] = [];
    }
    localReviews[spinResultRestaurant.id].push(newReview);

    // Save to LocalStorage
    saveReviews();

    // Re-render result reviews list
    renderResultReviews(spinResultRestaurant.id);

    // Reset comment field
    commentInput.value = '';
    authorInput.value = '';
    ratingSelect.value = '5';

    // Update grids as well
    renderAllRestaurantsGrid();
    renderFavoritesGrid();
  });

  // Search input in All Restaurants tab
  document.getElementById('search-input').addEventListener('input', () => {
    renderAllRestaurantsGrid();
  });

  // Quick Category Buttons in All Restaurants tab
  document.querySelectorAll('.quick-filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.quick-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderAllRestaurantsGrid();
    });
  });
}

// Switch between tabs
function switchTab(tabName) {
  activeTab = tabName;

  // Update navbar buttons active state
  document.querySelectorAll('.nav-btn').forEach(btn => {
    if (btn.getAttribute('data-tab') === tabName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Update tabs display
  document.querySelectorAll('.tab-pane').forEach(pane => {
    if (pane.id === `tab-${tabName}`) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });

  // Additional rendering depending on the tab
  if (tabName === 'favorites') {
    renderFavoritesGrid();
  } else if (tabName === 'all-restaurants') {
    renderAllRestaurantsGrid();
  }
}

// Toggle Theme (Dark / Light Mode)
function toggleTheme() {
  const isLight = document.body.classList.contains('light-mode');
  if (isLight) {
    document.body.classList.remove('light-mode');
    document.body.classList.add('dark-mode');
    localStorage.setItem('ku_theme', 'dark');
    updateThemeToggleUI('dark');
  } else {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    localStorage.setItem('ku_theme', 'light');
    updateThemeToggleUI('light');
  }
  // Redraw the wheel with updated segment text/colors
  drawWheel();
}

// Update Theme Toggle Button label/icons
function updateThemeToggleUI(theme) {
  const textEl = themeToggleBtn.querySelector('.theme-text');
  if (theme === 'light') {
    textEl.textContent = "다크 모드";
  } else {
    textEl.textContent = "라이트 모드";
  }
}

// Fetch all reviews for a restaurant (combines hardcoded DB ones + local storage ones)
function getRestaurantReviews(restaurantId) {
  const restaurant = dbRestaurants.find(r => r.id === restaurantId);
  if (!restaurant) return [];

  const dbRev = restaurant.reviews || [];
  const usrRev = localReviews[restaurantId] || [];
  return [...dbRev, ...usrRev];
}

// Calculate dynamic average rating (combines DB rating and local reviews)
function getRestaurantAvgRating(restaurantId) {
  const restaurant = dbRestaurants.find(r => r.id === restaurantId);
  if (!restaurant) return 0;

  const reviews = getRestaurantReviews(restaurantId);
  if (reviews.length === 0) return restaurant.rating || 0.0;

  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return parseFloat((sum / reviews.length).toFixed(1));
}

// Checkboxes & Slider filters logic
function updateFilters() {
  // Get active categories
  const checkedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
    .map(cb => cb.value);

  // Get max price
  const maxPrice = parseInt(priceSlider.value);

  // Filter restaurants
  currentFilteredRestaurants = dbRestaurants.filter(rest => {
    // Category matches
    const categoryMatches = checkedCategories.includes(rest.category);
    
    // Price matches (if slider is at maximum, ignore price restriction)
    const priceMatches = (maxPrice >= 21000) || (rest.minPrice <= maxPrice);

    return categoryMatches && priceMatches;
  });

  // Update count label
  matchingCountEl.textContent = `조건에 맞는 맛집: ${currentFilteredRestaurants.length}개`;

  // Disable spin button if no matches
  if (currentFilteredRestaurants.length === 0) {
    spinButton.disabled = true;
    spinButton.title = "조건에 부합하는 식당이 없습니다.";
  } else {
    spinButton.disabled = false;
    spinButton.title = "";
  }

  // Redraw the wheel
  drawWheel();
}

// Draw the Roulette Wheel on Canvas
function drawWheel() {
  const isLightMode = document.body.classList.contains('light-mode');
  const segmentColors = isLightMode ? WHEEL_COLORS_LIGHT : WHEEL_COLORS_DARK;
  const textColor = isLightMode ? '#1e293b' : '#f3f4f6';
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = Math.min(centerX, centerY) - 10;
  
  // Case: No matching restaurants
  if (currentFilteredRestaurants.length === 0) {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = isLightMode ? '#e2e8f0' : '#1e293b';
    ctx.fill();
    ctx.strokeStyle = isLightMode ? '#cbd5e1' : '#374151';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Draw central warning text
    ctx.fillStyle = isLightMode ? '#64748b' : '#9ca3af';
    ctx.font = "bold 16px 'Noto Sans KR'";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("조건에 맞는 맛집이 없습니다", centerX, centerY);
    return;
  }

  const numSegments = currentFilteredRestaurants.length;
  const arcSize = (2 * Math.PI) / numSegments;

  for (let i = 0; i < numSegments; i++) {
    const angle = currentRotationAngle + (i * arcSize);
    
    // Draw sector slice
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, angle, angle + arcSize);
    ctx.closePath();
    
    // Color cycle
    ctx.fillStyle = segmentColors[i % segmentColors.length];
    ctx.fill();

    // Outer border stroke
    ctx.strokeStyle = isLightMode ? '#ffffff' : '#0c0f14';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Write text inside segment
    ctx.save();
    
    // Translate to center, rotate to middle of segment
    ctx.translate(centerX, centerY);
    ctx.rotate(angle + (arcSize / 2));
    
    // Draw text horizontally starting from near the outer edge inwards
    ctx.fillStyle = segmentColors[i % segmentColors.length] === '#f1f5f9' || segmentColors[i % segmentColors.length] === '#e2e8f0' ? '#1f2937' : '#ffffff';
    
    // Adjust font size based on number of segments
    let fontSize = 14;
    if (numSegments > 12) fontSize = 11;
    else if (numSegments > 8) fontSize = 12;

    ctx.font = `bold ${fontSize}px 'Noto Sans KR'`;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    
    // Limit text length to avoid overflowing center
    const name = currentFilteredRestaurants[i].name;
    const truncatedName = name.length > 8 ? name.substring(0, 7) + '..' : name;
    
    // Position text inside the segment (radius * 0.85 places it near outer edge)
    ctx.fillText(truncatedName, radius * 0.85, 0);
    
    ctx.restore();
  }

  // Draw inner circle border for aesthetics
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
  ctx.strokeStyle = isLightMode ? '#e2e8f0' : 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Draw center hub circle
  ctx.beginPath();
  ctx.arc(centerX, centerY, 38, 0, 2 * Math.PI);
  ctx.fillStyle = isLightMode ? '#ffffff' : '#121721';
  ctx.fill();
  ctx.strokeStyle = varColorToHex('--color-primary');
  ctx.lineWidth = 3;
  ctx.stroke();

  // Tiny design circle
  ctx.beginPath();
  ctx.arc(centerX, centerY, 8, 0, 2 * Math.PI);
  ctx.fillStyle = varColorToHex('--color-primary');
  ctx.fill();
}

// Convert CSS Variable to hex for canvas usage if needed
function varColorToHex(varName) {
  // Standard fallback
  if (varName === '--color-primary') return '#8d0029';
  return '#ffffff';
}

// Synthetic Sound Generators using Web Audio API
function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function playTickSound() {
  if (!soundToggle.checked) return;
  try {
    initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(950, audioCtx.currentTime); // High pitch click
    osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.04);
    
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.04);
  } catch (e) {
    console.error("Web Audio tick error:", e);
  }
}

function playWinSound() {
  if (!soundToggle.checked) return;
  try {
    initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    // C Major Triad rising arpeggio
    const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    frequencies.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);
      
      gain.gain.setValueAtTime(0.08, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.25);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.25);
    });
  } catch (e) {
    console.error("Web Audio win chime error:", e);
  }
}

// Spin the Roulette Wheel
function spinWheel() {
  isSpinning = true;
  spinButton.disabled = true;
  document.getElementById('result-container').classList.add('hidden');
  document.getElementById('result-container').classList.remove('show');
  
  initAudio(); // Warm up audio context

  // 1. Choose a random restaurant index
  const numSegments = currentFilteredRestaurants.length;
  const winningIndex = Math.floor(Math.random() * numSegments);
  spinResultRestaurant = currentFilteredRestaurants[winningIndex];

  // 2. Physics values for spin
  // Wheel pointer is at top (-90 deg, or 3/2 * PI)
  // Angle per segment
  const arcSize = (2 * Math.PI) / numSegments;
  
  // We want the winning segment to land at 270 degrees (3/2 * PI) relative to canvas center
  // segment mid-angle is currentRotationAngle + (winningIndex * arcSize) + (arcSize/2)
  // Landing angle target: 3/2 * PI
  // We need to calculate what the ending rotation angle should be:
  // (3/2 * PI) - (winningIndex * arcSize) - (arcSize / 2)
  const baseEndAngle = (1.5 * Math.PI) - (winningIndex * arcSize) - (arcSize / 2);
  
  // Add 4-6 full spins (rotations) for animation length
  const extraSpins = (4 + Math.floor(Math.random() * 3)) * 2 * Math.PI;
  const targetEndRotation = baseEndAngle + extraSpins;
  
  const startRotation = currentRotationAngle % (2 * Math.PI);
  const totalRotationDiff = targetEndRotation - startRotation;
  
  // Animation loop details
  const duration = 4500; // 4.5 seconds
  const startTime = performance.now();
  
  let lastTickAngle = startRotation;
  const tickThreshold = (2 * Math.PI) / numSegments; // Tick sound every time a segment threshold passes the pointer

  function animateSpin(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing curve: Cubic Deceleration (Fast start, smooth deceleration)
    // easeOutCubic: f(t) = 1 - (1 - t)^3
    const easeProgress = 1 - Math.pow(1 - progress, 3.5);
    
    currentRotationAngle = startRotation + totalRotationDiff * easeProgress;
    
    // Check if we passed a segment boundary to play click sound
    const currentAngNormalized = currentRotationAngle;
    const diffAngle = Math.abs(currentAngNormalized - lastTickAngle);
    if (diffAngle >= tickThreshold) {
      playTickSound();
      lastTickAngle = currentAngNormalized;
    }
    
    drawWheel();
    
    if (progress < 1) {
      requestAnimationFrame(animateSpin);
    } else {
      finishSpin();
    }
  }
  
  requestAnimationFrame(animateSpin);
}

// Completed Spinning
function finishSpin() {
  isSpinning = false;
  spinButton.disabled = false;
  
  playWinSound();

  // Show result info
  const resultContainer = document.getElementById('result-container');
  resultContainer.classList.remove('hidden');
  setTimeout(() => {
    resultContainer.classList.add('show');
    // Scroll down smoothly to show result in view
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 50);

  // Fill in result content
  document.getElementById('res-name').textContent = spinResultRestaurant.name;
  document.getElementById('res-category').innerHTML = `<i data-lucide="tag"></i> ${spinResultRestaurant.category}`;
  document.getElementById('res-price').innerHTML = `<i data-lucide="won-sign"></i> ${spinResultRestaurant.minPrice.toLocaleString()}원 ~ ${spinResultRestaurant.maxPrice.toLocaleString()}원`;
  document.getElementById('res-time').innerHTML = `<i data-lucide="footprints"></i> ${spinResultRestaurant.walkingTime}`;
  document.getElementById('res-menu').textContent = spinResultRestaurant.menu;
  document.getElementById('res-desc').textContent = spinResultRestaurant.description;

  // Bookmarks check
  updateResultLikeButton(spinResultRestaurant.id);

  // Load reviews list
  renderResultReviews(spinResultRestaurant.id);

  // Update icons
  lucide.createIcons();
}

// Render Result Card reviews
function renderResultReviews(restaurantId) {
  const container = document.getElementById('res-reviews-list');
  container.innerHTML = '';
  
  const reviews = getRestaurantReviews(restaurantId);
  
  if (reviews.length === 0) {
    container.innerHTML = `<div class="empty-reviews text-muted" style="text-align: center; padding: 20px; font-size:12px;">아직 작성된 리뷰가 없습니다. 첫 리뷰를 작성해 보세요!</div>`;
    return;
  }

  // Newest reviews first
  const reversedReviews = [...reviews].reverse();

  reversedReviews.forEach(rev => {
    const starString = '⭐'.repeat(Math.round(rev.rating));
    const div = document.createElement('div');
    div.className = 'review-item';
    div.innerHTML = `
      <div class="review-meta">
        <span class="review-author">${escapeHtml(rev.author)}</span>
        <span class="review-rating">${starString} (${rev.rating})</span>
      </div>
      <div class="review-comment">${escapeHtml(rev.comment)}</div>
    `;
    container.appendChild(div);
  });
}

// Bookmarking Toggle
function toggleBookmark(restaurantId) {
  const index = bookmarks.indexOf(restaurantId);
  if (index === -1) {
    bookmarks.push(restaurantId);
  } else {
    bookmarks.splice(index, 1);
  }
  saveBookmarks();
}

// Update Result Card Bookmark icon status
function updateResultLikeButton(restaurantId) {
  const likeBtn = document.getElementById('res-like-btn');
  const isBookmarked = bookmarks.includes(restaurantId);
  
  if (isBookmarked) {
    likeBtn.classList.add('liked');
  } else {
    likeBtn.classList.remove('liked');
  }
}

// Render My Favorites Grid
function renderFavoritesGrid() {
  const grid = document.getElementById('favorites-grid');
  const emptyView = document.getElementById('favorites-empty-view');
  grid.innerHTML = '';

  const favoriteRestaurants = dbRestaurants.filter(r => bookmarks.includes(r.id));

  if (favoriteRestaurants.length === 0) {
    grid.style.display = 'none';
    emptyView.style.display = 'flex';
    return;
  }

  grid.style.display = 'grid';
  emptyView.style.display = 'none';

  favoriteRestaurants.forEach(rest => {
    const avgRating = getRestaurantAvgRating(rest.id);
    const starString = '⭐ ' + avgRating;

    const card = document.createElement('div');
    card.className = 'restaurant-card';
    card.innerHTML = `
      <div class="card-header-row">
        <h4>${rest.name}</h4>
        <button class="like-btn liked" data-id="${rest.id}" title="찜 해제">
          <i data-lucide="heart" style="fill: var(--color-heart); color: var(--color-heart);"></i>
        </button>
      </div>
      <div class="result-badges">
        <span class="badge badge-category">${rest.category}</span>
        <span class="badge badge-price">${rest.minPrice.toLocaleString()}원 ~ ${rest.maxPrice.toLocaleString()}원</span>
        <span class="badge badge-time">${rest.walkingTime}</span>
      </div>
      <div class="card-desc">${rest.description}</div>
      <div class="card-footer-row">
        <div class="rating-badge">${starString}</div>
        <div class="recommend-menu" style="font-size:12px; font-weight:600; color:var(--color-primary)">
          대표: ${rest.menu}
        </div>
      </div>
    `;

    // Heart click listener in grid card
    card.querySelector('.like-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleBookmark(rest.id);
      renderFavoritesGrid();
      // If the result card is currently showing the unbookmarked item, sync it.
      if (spinResultRestaurant && spinResultRestaurant.id === rest.id) {
        updateResultLikeButton(rest.id);
      }
    });

    grid.appendChild(card);
  });

  lucide.createIcons();
}

// Render All Restaurants Grid with search & quick categories
function renderAllRestaurantsGrid() {
  const grid = document.getElementById('all-restaurants-grid');
  grid.innerHTML = '';

  const searchQuery = document.getElementById('search-input').value.toLowerCase().trim();
  const activeCategoryFilter = document.querySelector('.quick-filter-btn.active').getAttribute('data-filter');

  const filtered = dbRestaurants.filter(rest => {
    // 1. Category check
    const matchesCategory = (activeCategoryFilter === '전체') || (rest.category === activeCategoryFilter);
    
    // 2. Query check (name or menu)
    const matchesQuery = rest.name.toLowerCase().includes(searchQuery) || 
                         rest.menu.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-view" style="grid-column: 1 / -1;">
        <i data-lucide="frown" class="empty-icon text-muted"></i>
        <h3>일치하는 맛집이 없습니다.</h3>
        <p>검색어나 필터 조건을 다른 값으로 설정해 보세요.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  filtered.forEach(rest => {
    const isLiked = bookmarks.includes(rest.id);
    const heartFill = isLiked ? 'fill: var(--color-heart); color: var(--color-heart);' : '';
    const likedClass = isLiked ? 'liked' : '';
    const avgRating = getRestaurantAvgRating(rest.id);
    const starString = '⭐ ' + avgRating;

    const card = document.createElement('div');
    card.className = 'restaurant-card';
    card.innerHTML = `
      <div class="card-header-row">
        <h4>${rest.name}</h4>
        <button class="like-btn ${likedClass}" data-id="${rest.id}" title="찜하기">
          <i data-lucide="heart" style="${heartFill}"></i>
        </button>
      </div>
      <div class="result-badges">
        <span class="badge badge-category">${rest.category}</span>
        <span class="badge badge-price">${rest.minPrice.toLocaleString()}원 ~ ${rest.maxPrice.toLocaleString()}원</span>
        <span class="badge badge-time">${rest.walkingTime}</span>
      </div>
      <div class="card-desc">${rest.description}</div>
      <div class="card-footer-row">
        <div class="rating-badge">${starString}</div>
        <div class="recommend-menu" style="font-size:12px; font-weight:600; color:var(--color-primary)">
          대표: ${rest.menu}
        </div>
      </div>
    `;

    // Heart toggle listener in card list
    card.querySelector('.like-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleBookmark(rest.id);
      renderAllRestaurantsGrid();
      if (spinResultRestaurant && spinResultRestaurant.id === rest.id) {
        updateResultLikeButton(rest.id);
      }
    });

    grid.appendChild(card);
  });

  lucide.createIcons();
}

// Simple HTML escaping helper to prevent XSS in review inputs
function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
