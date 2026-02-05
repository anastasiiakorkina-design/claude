/* ============================================
   THE FOOD PROJECT AT THE POINT
   app.js — All editable site data + interactivity
   ============================================ */

// =============================================
// EDITABLE DATA — Change content here
// =============================================

const SITE_DATA = {

  // ---- Business info ----
  business: {
    name: 'The Food Project at The Point',
    phone: '01224 600067',
    phoneAlt: '01224 516169',
    address: 'Union Point, Blaikie\'s Quay, Aberdeen AB11 5BY',
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Union+Point+Blaikies+Quay+Aberdeen+AB11+5BY',
    facebook: 'https://www.facebook.com/tfpaberdeen/',
    instagram: 'https://www.instagram.com/thefoodprojectabdn/',
  },

  // ---- Opening hours (24-hour format, UK time) ----
  // dayOfWeek: 0=Sun, 1=Mon, ..., 6=Sat
  hours: [
    { day: 'Monday',    open: '07:00', close: '14:00', dayNum: 1 },
    { day: 'Tuesday',   open: '07:00', close: '14:00', dayNum: 2 },
    { day: 'Wednesday', open: '07:00', close: '14:00', dayNum: 3 },
    { day: 'Thursday',  open: '07:00', close: '14:00', dayNum: 4 },
    { day: 'Friday',    open: '07:00', close: '14:00', dayNum: 5 },
    { day: 'Saturday',  open: null,    close: null,     dayNum: 6 },
    { day: 'Sunday',    open: null,    close: null,     dayNum: 0 },
  ],

  // ---- Feature cards ----
  features: [
    {
      icon: '🍳',
      title: 'Breakfast till 11',
      desc: 'Rolls, fry-ups, porridge — proper fuel to start your morning right.',
    },
    {
      icon: '☕',
      title: 'Lavazza Coffee',
      desc: 'Quality espresso, flat whites, and all your favourites — brewed fresh.',
    },
    {
      icon: '🥣',
      title: 'Fresh Soups & Specials',
      desc: 'Homemade soups and daily lunch specials that change with the season.',
    },
    {
      icon: '📦',
      title: 'Takeaway Friendly',
      desc: 'In a rush? Grab and go — we\'ll have it ready before you reach the door.',
    },
  ],

  // ---- Today's special (edit daily) ----
  todaysSpecial: {
    name: 'Cullen Skink & Crusty Roll',
    desc: 'Rich, creamy smoked haddock soup — a proper Aberdeen classic. Served with a warm buttered roll.',
    tag: "Today's Special",
  },

  // ---- Menu ----
  // Categories: each has a key, label, and items
  // Tags: V = Vegetarian, VE = Vegan, GF = Gluten-Free
  // Prices: set to null or '' if you don't want to show a price
  menuCategories: [
    {
      key: 'breakfast',
      label: 'Breakfast',
      items: [
        { name: 'Bacon Roll', desc: 'Smoked back bacon on a soft morning roll.', tags: [], price: null },
        { name: 'Sausage Roll', desc: 'Pork sausage on a morning roll with brown sauce.', tags: [], price: null },
        { name: 'Square Sausage Roll', desc: 'Lorne sausage on a roll — the Scottish classic.', tags: [], price: null },
        { name: 'Egg Roll', desc: 'Fried or scrambled egg on a soft roll.', tags: ['V'], price: null },
        { name: 'Full Breakfast', desc: 'Bacon, sausage, egg, beans, toast, black pudding, tattie scone.', tags: [], price: null },
        { name: 'Veggie Breakfast', desc: 'Eggs, beans, toast, mushrooms, tomato, tattie scone.', tags: ['V'], price: null },
        { name: 'Porridge', desc: 'Creamy oats with honey or jam.', tags: ['V', 'GF'], price: null },
        { name: 'Toast & Jam', desc: 'Thick-cut white or wholemeal toast with butter & jam.', tags: ['V'], price: null },
      ],
    },
    {
      key: 'lunch',
      label: 'Lunch',
      items: [
        { name: 'Soup of the Day', desc: 'Homemade daily — ask what\'s on. Served with a roll.', tags: ['V'], price: null },
        { name: 'Chicken Mayo Sandwich', desc: 'Shredded chicken, mayo, lettuce on your choice of bread.', tags: [], price: null },
        { name: 'Tuna Crunch Wrap', desc: 'Tuna, sweetcorn, crispy lettuce in a toasted wrap.', tags: [], price: null },
        { name: 'Ham & Cheese Toastie', desc: 'Classic toasted sandwich with melted cheddar.', tags: [], price: null },
        { name: 'BLT', desc: 'Bacon, lettuce, tomato with mayo on toasted bread.', tags: [], price: null },
        { name: 'Jacket Potato', desc: 'Fluffy baked potato with a choice of filling.', tags: ['V', 'GF'], price: null },
        { name: 'Daily Special', desc: 'Changes daily — ask at the counter!', tags: [], price: null },
      ],
    },
    {
      key: 'hot-drinks',
      label: 'Hot Drinks',
      items: [
        { name: 'Americano', desc: 'Double shot Lavazza espresso with hot water.', tags: ['V', 'VE'], price: null },
        { name: 'Latte', desc: 'Smooth, creamy steamed milk with espresso.', tags: ['V'], price: null },
        { name: 'Cappuccino', desc: 'Espresso, steamed milk, silky foam.', tags: ['V'], price: null },
        { name: 'Flat White', desc: 'Double shot with velvety microfoam.', tags: ['V'], price: null },
        { name: 'Mocha', desc: 'Espresso, chocolate, steamed milk, cream.', tags: ['V'], price: null },
        { name: 'Hot Chocolate', desc: 'Rich chocolate with steamed milk. Add marshmallows!', tags: ['V'], price: null },
        { name: 'Tea', desc: 'Scottish Blend or herbal — your pick.', tags: ['V', 'VE'], price: null },
      ],
    },
    {
      key: 'cold-drinks',
      label: 'Cold Drinks',
      items: [
        { name: 'Iced Latte', desc: 'Espresso over ice with cold milk.', tags: ['V'], price: null },
        { name: 'Iced Americano', desc: 'Double shot espresso over ice.', tags: ['V', 'VE'], price: null },
        { name: 'Fresh Orange Juice', desc: 'Cold-pressed OJ.', tags: ['V', 'VE', 'GF'], price: null },
        { name: 'Soft Drinks', desc: 'Selection of cans and bottles.', tags: ['V', 'VE'], price: null },
        { name: 'Water', desc: 'Still or sparkling.', tags: ['V', 'VE', 'GF'], price: null },
      ],
    },
    {
      key: 'specials',
      label: 'Specials',
      items: [
        { name: 'Cullen Skink', desc: 'Traditional smoked haddock soup — thick, creamy, warming.', tags: ['GF'], price: null },
        { name: 'Steak Pie', desc: 'Homemade steak pie with gravy, chips or mash.', tags: [], price: null },
        { name: 'Mac & Cheese', desc: 'Baked macaroni with a crispy breadcrumb top.', tags: ['V'], price: null },
      ],
    },
  ],

  // ---- Gallery ----
  // Replace 'src' with real image paths when available
  // For now, placeholders are rendered via CSS
  gallery: [
    { src: 'assets/gallery-01.jpg', alt: 'Freshly made breakfast roll', caption: 'Breakfast rolls — made fresh every morning' },
    { src: 'assets/gallery-02.jpg', alt: 'Lavazza coffee being poured', caption: 'Lavazza coffee, brewed to order' },
    { src: 'assets/gallery-03.jpg', alt: 'Homemade soup of the day', caption: 'Homemade soup — changes daily' },
    { src: 'assets/gallery-04.jpg', alt: 'Cafe interior with harbour view', caption: 'Relaxed harbour-side seating' },
    { src: 'assets/gallery-05.jpg', alt: 'Lunch special plated up', caption: 'Lunch specials, always fresh' },
    { src: 'assets/gallery-06.jpg', alt: 'Coffee and cake', caption: 'Coffee and a treat' },
  ],

  // ---- Reviews (placeholder — replace with real reviews) ----
  // These are FICTIONAL placeholder reviews for demonstration only
  reviews: [
    { text: 'Best breakfast roll in Aberdeen, hands down. The bacon is always crispy and the coffee is spot on.', author: 'Jamie M.', source: 'Google Review', stars: 5 },
    { text: 'We pop in every morning before work. Quick service, friendly staff, and the soup is always incredible.', author: 'Sarah T.', source: 'Google Review', stars: 5 },
    { text: 'Hidden gem by the harbour. Great value lunches and the Lavazza coffee is excellent.', author: 'David K.', source: 'Facebook', stars: 5 },
    { text: 'Ordered catering for our office meeting — sandwiches, soup, and coffee for 15 people. Everything was fresh and arrived on time. Will definitely use again.', author: 'Claire W.', source: 'Google Review', stars: 5 },
    { text: 'Love this place. No fuss, no gimmicks — just really good food at fair prices. The full breakfast is a proper feed.', author: 'Graeme R.', source: 'Facebook', stars: 5 },
    { text: 'Popped in for a quick coffee and ended up staying for lunch. The daily special was fantastic. Friendly atmosphere.', author: 'Emma L.', source: 'Google Review', stars: 4 },
    { text: 'The tattie scone on the full breakfast is a game changer. Proper Scottish cafe done right.', author: 'Ross B.', source: 'Google Review', stars: 5 },
    { text: 'Perfect spot for a working lunch. Good Wi-Fi, great coffee, and the toasties are class.', author: 'Nicola H.', source: 'Facebook', stars: 5 },
  ],

  // ---- Trust badges ----
  trustBadges: [
    { icon: '⭐', text: 'Local favourite' },
    { icon: '⚡', text: 'Quick breakfast' },
    { icon: '💷', text: 'Great value' },
  ],
};


// =============================================
// UTILITY FUNCTIONS
// =============================================

/**
 * Get current UK time (Europe/London handles GMT/BST automatically)
 */
function getUKTime() {
  const now = new Date();
  const ukString = now.toLocaleString('en-GB', { timeZone: 'Europe/London' });
  // Parse "DD/MM/YYYY, HH:MM:SS"
  const parts = ukString.split(', ');
  const timeParts = parts[1].split(':');
  const dateParts = parts[0].split('/');
  const ukDate = new Date(
    parseInt(dateParts[2]),
    parseInt(dateParts[1]) - 1,
    parseInt(dateParts[0]),
    parseInt(timeParts[0]),
    parseInt(timeParts[1]),
    parseInt(timeParts[2] || 0)
  );
  return ukDate;
}

/**
 * Check if the cafe is currently open
 */
function isOpenNow() {
  const uk = getUKTime();
  const dayNum = uk.getDay(); // 0=Sun
  const hours = SITE_DATA.hours.find(h => h.dayNum === dayNum);
  if (!hours || !hours.open) return false;

  const currentMinutes = uk.getHours() * 60 + uk.getMinutes();
  const [openH, openM] = hours.open.split(':').map(Number);
  const [closeH, closeM] = hours.close.split(':').map(Number);
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
}

/**
 * Show a toast notification
 */
function showToast(message, duration = 3500) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  toastMsg.textContent = message;
  toast.hidden = false;
  // Force reflow
  toast.offsetHeight;
  toast.classList.add('visible');

  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => { toast.hidden = true; }, 300);
  }, duration);
}


// =============================================
// RENDER FUNCTIONS
// =============================================

/**
 * Render open/closed badge in hero
 */
function renderOpenStatus() {
  const badge = document.getElementById('open-status-badge');
  const open = isOpenNow();
  badge.className = `hero-badge ${open ? 'open' : 'closed'}`;
  badge.innerHTML = `
    <span class="hero-badge-dot"></span>
    ${open ? 'Open now' : 'Closed'}
  `;
}

/**
 * Render feature cards
 */
function renderFeatures() {
  const grid = document.getElementById('features-grid');
  grid.innerHTML = SITE_DATA.features.map(f => `
    <div class="feature-card fade-in">
      <span class="feature-icon" aria-hidden="true">${f.icon}</span>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
    </div>
  `).join('');
}

/**
 * Render menu tabs and items
 */
function renderMenu() {
  const tabsContainer = document.getElementById('menu-tabs');
  const itemsContainer = document.getElementById('menu-items');

  // Render tabs
  tabsContainer.innerHTML = SITE_DATA.menuCategories.map((cat, i) => `
    <button class="menu-tab${i === 0 ? ' active' : ''}"
            role="tab"
            aria-selected="${i === 0 ? 'true' : 'false'}"
            data-category="${cat.key}"
            id="tab-${cat.key}"
            aria-controls="panel-${cat.key}">
      ${cat.label}
    </button>
  `).join('');

  // Show first category
  renderMenuItems(SITE_DATA.menuCategories[0].key);

  // Tab click handlers
  tabsContainer.addEventListener('click', (e) => {
    const tab = e.target.closest('.menu-tab');
    if (!tab) return;

    // Update tabs
    tabsContainer.querySelectorAll('.menu-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    renderMenuItems(tab.dataset.category);
  });

  // Keyboard navigation for tabs
  tabsContainer.addEventListener('keydown', (e) => {
    const tabs = [...tabsContainer.querySelectorAll('.menu-tab')];
    const current = tabs.findIndex(t => t === document.activeElement);
    let next = -1;

    if (e.key === 'ArrowRight') next = (current + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;

    if (next >= 0) {
      e.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    }
  });
}

function renderMenuItems(categoryKey) {
  const itemsContainer = document.getElementById('menu-items');
  const category = SITE_DATA.menuCategories.find(c => c.key === categoryKey);
  if (!category) return;

  itemsContainer.innerHTML = category.items.map(item => `
    <div class="menu-item fade-in">
      <div class="menu-item-info">
        <div class="menu-item-name">${item.name}</div>
        <div class="menu-item-desc">${item.desc}</div>
        ${item.tags.length ? `
          <div class="menu-item-tags">
            ${item.tags.map(tag => `<span class="diet-tag ${tag.toLowerCase()}" title="${getDietLabel(tag)}" aria-label="${getDietLabel(tag)}">${tag}</span>`).join('')}
          </div>
        ` : ''}
      </div>
      ${item.price ? `<span class="menu-item-price">${item.price}</span>` : ''}
    </div>
  `).join('');

  // Re-observe for fade-in
  observeFadeIns();
}

function getDietLabel(tag) {
  const labels = { V: 'Vegetarian', VE: 'Vegan', GF: 'Gluten-Free' };
  return labels[tag] || tag;
}

/**
 * Render today's special
 */
function renderTodaysSpecial() {
  const container = document.getElementById('todays-special');
  const s = SITE_DATA.todaysSpecial;
  container.innerHTML = `
    <div>
      <span class="todays-special-label">⭐ ${s.tag}</span>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
    </div>
  `;
}

/**
 * Render gallery
 */
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = SITE_DATA.gallery.map((img, i) => `
    <div class="gallery-item fade-in" data-index="${i}" tabindex="0" role="button" aria-label="View image: ${img.alt}">
      <div class="gallery-placeholder">
        <span class="gallery-placeholder-icon" aria-hidden="true">${getGalleryIcon(i)}</span>
        <span>${img.caption}</span>
        <small style="margin-top:4px; opacity:0.6;">Replace: ${img.src}</small>
      </div>
      <span class="gallery-caption">${img.caption}</span>
    </div>
  `).join('');

  // When real images are available, replace the gallery-placeholder divs with:
  // <img src="${img.src}" alt="${img.alt}" loading="lazy">
}

function getGalleryIcon(index) {
  const icons = ['🥓', '☕', '🥣', '🪟', '🍽️', '🍰'];
  return icons[index % icons.length];
}

/**
 * Render reviews carousel
 */
function renderReviews() {
  const track = document.getElementById('reviews-track');
  track.innerHTML = SITE_DATA.reviews.map((r, i) => `
    <div class="review-card" role="group" aria-roledescription="slide" aria-label="Review ${i + 1} of ${SITE_DATA.reviews.length}">
      <div class="review-stars" aria-label="${r.stars} out of 5 stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author">${r.author}</div>
      <div class="review-source">${r.source}</div>
    </div>
  `).join('');

  // Trust badges
  const badgesContainer = document.getElementById('trust-badges');
  badgesContainer.innerHTML = SITE_DATA.trustBadges.map(b => `
    <span class="trust-badge">
      <span class="trust-badge-icon" aria-hidden="true">${b.icon}</span>
      ${b.text}
    </span>
  `).join('');
}

/**
 * Render opening hours table
 */
function renderHoursTable() {
  const container = document.getElementById('location-hours');
  const uk = getUKTime();
  const todayNum = uk.getDay();
  const open = isOpenNow();

  container.innerHTML = `
    <h4>Opening Hours
      <span class="hours-indicator ${open ? 'open' : 'closed'}">
        ${open ? '● Open now' : '● Closed'}
      </span>
    </h4>
    <table class="hours-table" aria-label="Opening hours">
      <tbody>
        ${SITE_DATA.hours.map(h => `
          <tr class="${h.dayNum === todayNum ? 'today' : ''}">
            <td>${h.day}${h.dayNum === todayNum ? ' (today)' : ''}</td>
            <td>${h.open ? `${formatTime(h.open)} – ${formatTime(h.close)}` : 'Closed'}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function formatTime(time24) {
  const [h, m] = time24.split(':').map(Number);
  const period = h >= 12 ? 'pm' : 'am';
  const h12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${h12}${m > 0 ? ':' + String(m).padStart(2, '0') : ''}${period}`;
}

/**
 * Set footer year
 */
function setFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}


// =============================================
// INTERACTIVITY
// =============================================

/**
 * Sticky header shadow on scroll
 */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  const observer = new IntersectionObserver(
    ([entry]) => {
      header.classList.toggle('scrolled', !entry.isIntersecting);
    },
    { threshold: 0, rootMargin: '-1px 0px 0px 0px' }
  );
  // Observe a tiny sentinel at the top
  const sentinel = document.createElement('div');
  sentinel.style.height = '1px';
  sentinel.style.position = 'absolute';
  sentinel.style.top = '0';
  document.body.prepend(sentinel);
  observer.observe(sentinel);
}

/**
 * Mobile navigation
 */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('main-nav');
  const overlay = document.getElementById('mobile-nav-overlay');
  const navLinks = nav.querySelectorAll('a');
  let focusableEls = [];
  let firstFocusable, lastFocusable;

  function openNav() {
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close navigation menu');
    nav.classList.add('open');
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('nav-open');

    // Focus trap
    focusableEls = [hamburger, ...navLinks];
    firstFocusable = focusableEls[0];
    lastFocusable = focusableEls[focusableEls.length - 1];
    navLinks[0].focus();
  }

  function closeNav() {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    nav.classList.remove('open');
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('nav-open');
    hamburger.focus();
  }

  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.contains('open');
    isOpen ? closeNav() : openNav();
  });

  overlay.addEventListener('click', closeNav);

  // Close on link click
  navLinks.forEach(link => {
    link.addEventListener('click', closeNav);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeNav();
    }

    // Focus trap
    if (e.key === 'Tab' && nav.classList.contains('open')) {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });
}

/**
 * Gallery lightbox
 */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  let currentIndex = 0;
  let previousFocus = null;

  function openLightbox(index) {
    currentIndex = index;
    updateLightboxContent();
    previousFocus = document.activeElement;
    lightbox.hidden = false;
    // Force reflow for transition
    lightbox.offsetHeight;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      lightbox.hidden = true;
      if (previousFocus) previousFocus.focus();
    }, 250);
  }

  function updateLightboxContent() {
    const item = SITE_DATA.gallery[currentIndex];
    // Since we're using placeholders, show the placeholder info
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = item.caption;
    // If image fails to load, show alt text
    lbImg.onerror = function() {
      this.style.display = 'none';
      lbCaption.textContent = `[${item.caption}] — Replace with: ${item.src}`;
    };
  }

  function next() {
    currentIndex = (currentIndex + 1) % SITE_DATA.gallery.length;
    updateLightboxContent();
  }

  function prev() {
    currentIndex = (currentIndex - 1 + SITE_DATA.gallery.length) % SITE_DATA.gallery.length;
    updateLightboxContent();
  }

  // Event listeners
  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // Gallery item clicks
  document.getElementById('gallery-grid').addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (item) openLightbox(parseInt(item.dataset.index, 10));
  });

  document.getElementById('gallery-grid').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const item = e.target.closest('.gallery-item');
      if (item) {
        e.preventDefault();
        openLightbox(parseInt(item.dataset.index, 10));
      }
    }
  });
}

/**
 * Reviews carousel
 */
function initCarousel() {
  const track = document.getElementById('reviews-track');
  const dotsContainer = document.getElementById('carousel-dots');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const cards = track.querySelectorAll('.review-card');
  let current = 0;
  let cardsPerView = 1;
  let autoplayTimer;

  function getCardsPerView() {
    const w = window.innerWidth;
    if (w >= 1024) return 3;
    if (w >= 640) return 2;
    return 1;
  }

  function getTotalSlides() {
    return Math.ceil(cards.length / cardsPerView);
  }

  function updateCarousel() {
    cardsPerView = getCardsPerView();
    const totalSlides = getTotalSlides();
    if (current >= totalSlides) current = totalSlides - 1;

    // Compute card width including gap
    const gap = 24; // matches var(--space-lg) roughly
    const containerWidth = track.parentElement.offsetWidth;
    const cardWidth = (containerWidth - gap * (cardsPerView - 1)) / cardsPerView;

    cards.forEach(card => {
      card.style.flex = `0 0 ${cardWidth}px`;
      card.style.maxWidth = `${cardWidth}px`;
    });

    const offset = current * (cardWidth + gap) * cardsPerView;
    track.style.transform = `translateX(-${offset}px)`;

    // Dots
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('button');
      dot.className = `carousel-dot${i === current ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to review group ${i + 1}`);
      dot.addEventListener('click', () => { goTo(i); });
      dotsContainer.appendChild(dot);
    }
  }

  function goTo(index) {
    const totalSlides = getTotalSlides();
    current = ((index % totalSlides) + totalSlides) % totalSlides;
    updateCarousel();
    resetAutoplay();
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => goTo(current + 1), 5000);
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Pause autoplay on hover
  track.parentElement.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
  track.parentElement.addEventListener('mouseleave', resetAutoplay);

  // Responsive
  window.addEventListener('resize', () => {
    updateCarousel();
  });

  updateCarousel();
  resetAutoplay();
}

/**
 * Scroll-based fade-in with IntersectionObserver
 */
function initFadeIns() {
  if (!('IntersectionObserver' in window)) {
    // Fallback: show everything
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    return;
  }

  window._fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        window._fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  observeFadeIns();
}

function observeFadeIns() {
  if (!window._fadeObserver) return;
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => {
    window._fadeObserver.observe(el);
  });
}

/**
 * Form validation
 */
function initForm() {
  const form = document.getElementById('catering-form');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Clear previous errors
    form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

    let valid = true;

    // Name
    const name = form.querySelector('#form-name');
    if (!name.value.trim()) {
      showFieldError(name, 'error-name', 'Please enter your name.');
      valid = false;
    }

    // Email
    const email = form.querySelector('#form-email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      showFieldError(email, 'error-email', 'Please enter your email.');
      valid = false;
    } else if (!emailRegex.test(email.value.trim())) {
      showFieldError(email, 'error-email', 'Please enter a valid email address.');
      valid = false;
    }

    // Message
    const message = form.querySelector('#form-message');
    if (!message.value.trim()) {
      showFieldError(message, 'error-message', 'Please tell us what you need.');
      valid = false;
    }

    if (valid) {
      // Simulate submission (no backend)
      showToast('Enquiry sent! We\'ll get back to you soon.');
      form.reset();
    }
  });

  function showFieldError(input, errorId, msg) {
    input.classList.add('error');
    document.getElementById(errorId).textContent = msg;
  }
}

/**
 * Smooth scroll for nav links (with offset for sticky header)
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const headerHeight = document.getElementById('site-header').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

      window.scrollTo({ top, behavior: 'smooth' });

      // Update URL without scroll
      history.pushState(null, '', href);
    });
  });
}


// =============================================
// INIT
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  // Render dynamic content
  renderOpenStatus();
  renderFeatures();
  renderMenu();
  renderTodaysSpecial();
  renderGallery();
  renderReviews();
  renderHoursTable();
  setFooterYear();

  // Init interactivity
  initHeaderScroll();
  initMobileNav();
  initLightbox();
  initCarousel();
  initFadeIns();
  initForm();
  initSmoothScroll();

  // Update open status every minute
  setInterval(renderOpenStatus, 60000);
  setInterval(renderHoursTable, 60000);
});
