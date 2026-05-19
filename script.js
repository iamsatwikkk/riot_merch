/* ===== RIOT GEAR — script.js ===== */

// ===== REVIEW DATA =====
const seedReviews = [
  {
    name: "PhantomX#2077",
    title: "Built for the streets, hits like a loadout drop",
    body: "Wore this to a gaming convention and got stopped 12 times. The fit is aggressive in the best way — boxy shoulders, clean lines. Pockets are deep enough to carry a full set of peripherals. Water repellent held up in light rain. Absolutely buying the hoodie next.",
    rating: 5,
    date: "May 12, 2026",
    badge: "VERIFIED PURCHASE"
  },
  {
    name: "NeonReaper#0451",
    title: "Almost perfect — sizing runs large",
    body: "Quality is insane for the price point. The DWR coating is legit — beads right off. Only reason I knocked a star is the fit runs a full size large. Ordered M, should have gone S. Sleeves are a bit long too. Other than that, this jacket will outlast most brands twice the cost.",
    rating: 4,
    date: "May 3, 2026",
    badge: "VERIFIED PURCHASE"
  },
  {
    name: "GhostWire#9921",
    title: "Riot patch on the chest? Instant co-sign.",
    body: "The branding placement is clean without being loud. The tactical patch sits right and the color blocking on the sleeve stripes pops. Wore it at a stream event and it photographed like a dream. Structured enough for events, light enough to move in. 10/10 aesthetic.",
    rating: 5,
    date: "April 28, 2026",
    badge: "TOP REVIEWER"
  },
  {
    name: "ArcLight#3344",
    title: "Solid mid-layer, great for ops",
    body: "Using this as a shell over a thermal and it works great. The inner zipper pockets are deep and secure — perfect for keeping essentials. Build quality is solid, stitching feels reinforced at stress points. Not the warmest standalone jacket but that's not what it's for.",
    rating: 4,
    date: "April 19, 2026",
    badge: "VERIFIED PURCHASE"
  },
  {
    name: "SilentStrike#8800",
    title: "Looks better in person",
    body: "Product photos don't do it justice. The matte finish on the shell has this subtle texture that you can't see in images. Zippers feel premium — smooth pull, solid grip. The cut is very intentional. This isn't a costume, it's actual apparel engineered with care.",
    rating: 5,
    date: "April 10, 2026",
    badge: "VERIFIED PURCHASE"
  },
  {
    name: "VexCore#1122",
    title: "Good jacket, wish it had a hood",
    body: "Everything about this works — fit, material, pockets, branding. My only gripe is it could really use a removable hood. For the tactical look they're going for, a detachable hood would complete it. Still giving 4 stars because what's here is genuinely excellent.",
    rating: 4,
    date: "March 30, 2026",
    badge: "VERIFIED PURCHASE"
  }
];

let displayedReviews = 0;
const REVIEWS_PER_PAGE = 3;
let selectedRating = 0;
let cartCount = 2;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderReviews(REVIEWS_PER_PAGE);
  initSizeButtons();
  initColorSwatches();
  initGalleryThumbs();
  initStarPicker();
  initReviewForm();
  initHeroButtons();
  initAddToCart();
  initWishlist();
  initLoadMore();
  animateOnScroll();
  animateBars();
});

// ===== RENDER REVIEWS =====
function renderReviews(count) {
  const grid = document.getElementById('reviewsGrid');
  const slice = seedReviews.slice(displayedReviews, displayedReviews + count);

  slice.forEach((r, i) => {
    const card = createReviewCard(r, (displayedReviews + i) * 80);
    grid.appendChild(card);
  });

  displayedReviews += slice.length;

  const loadBtn = document.getElementById('loadMoreBtn');
  if (displayedReviews >= seedReviews.length) {
    loadBtn.style.opacity = '0.3';
    loadBtn.style.pointerEvents = 'none';
    loadBtn.textContent = 'ALL REVIEWS LOADED';
  }
}

function createReviewCard(r, delay = 0) {
  const card = document.createElement('div');
  card.className = 'review-card';
  card.style.animationDelay = delay + 'ms';

  const stars = '★'.repeat(r.rating) + '<span class="star-empty">' + '★'.repeat(5 - r.rating) + '</span>';
  const initial = r.name.charAt(0).toUpperCase();

  card.innerHTML = `
    <div class="rc-header">
      <div class="rc-avatar">${initial}</div>
      <div class="rc-meta">
        <div class="rc-name">${r.name}</div>
        <div class="rc-date">${r.date}</div>
      </div>
      <div class="rc-stars">${stars}</div>
    </div>
    <div class="rc-title">${r.title}</div>
    <div class="rc-body">${r.body}</div>
    ${r.badge ? `<span class="rc-badge">${r.badge}</span>` : ''}
  `;
  return card;
}

// ===== LOAD MORE =====
function initLoadMore() {
  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    renderReviews(REVIEWS_PER_PAGE);
  });
}

// ===== SIZE BUTTONS =====
function initSizeButtons() {
  const btns = document.querySelectorAll('.size-btn:not(.out)');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

// ===== COLOR SWATCHES =====
function initColorSwatches() {
  const swatches = document.querySelectorAll('.color-swatch');
  const colorName = document.getElementById('colorName');
  swatches.forEach(s => {
    s.addEventListener('click', () => {
      swatches.forEach(sw => sw.classList.remove('active'));
      s.classList.add('active');
      colorName.textContent = s.dataset.name;
    });
  });
}

// ===== GALLERY THUMBS =====
function initGalleryThumbs() {
  const thumbs = document.querySelectorAll('.thumb');
  const overlayText = document.querySelector('.gallery-overlay-text');
  const viewLabels = {
    front: 'RG-01 ALPHA — FRONT',
    back: 'RG-01 ALPHA — BACK',
    detail: 'RG-01 ALPHA — DETAIL',
    worn: 'RG-01 ALPHA — WORN'
  };

  thumbs.forEach(t => {
    t.addEventListener('click', () => {
      thumbs.forEach(th => th.classList.remove('active'));
      t.classList.add('active');
      if (overlayText) overlayText.textContent = viewLabels[t.dataset.view] || 'RG-01 ALPHA';
    });
  });
}

// ===== STAR PICKER =====
function initStarPicker() {
  const stars = document.querySelectorAll('.star-pick');
  stars.forEach(s => {
    s.addEventListener('mouseover', () => highlightStars(parseInt(s.dataset.val)));
    s.addEventListener('mouseleave', () => highlightStars(selectedRating));
    s.addEventListener('click', () => {
      selectedRating = parseInt(s.dataset.val);
      highlightStars(selectedRating);
    });
  });
}

function highlightStars(val) {
  document.querySelectorAll('.star-pick').forEach(s => {
    const n = parseInt(s.dataset.val);
    s.classList.toggle('active', n <= val);
  });
}

// ===== REVIEW FORM =====
function initReviewForm() {
  const writeBtn = document.getElementById('writeReviewBtn');
  const cancelBtn = document.getElementById('cancelReviewBtn');
  const submitBtn = document.getElementById('submitReviewBtn');
  const form = document.getElementById('reviewForm');

  writeBtn.addEventListener('click', () => {
    form.classList.toggle('hidden');
    if (!form.classList.contains('hidden')) {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  cancelBtn.addEventListener('click', () => {
    form.classList.add('hidden');
    resetForm();
  });

  submitBtn.addEventListener('click', () => {
    const name = document.getElementById('reviewName').value.trim();
    const title = document.getElementById('reviewTitle').value.trim();
    const body = document.getElementById('reviewBody').value.trim();

    if (!name) { shake(document.getElementById('reviewName')); showToast('Enter your name!'); return; }
    if (!selectedRating) { shake(document.getElementById('starPicker')); showToast('Pick a star rating!'); return; }
    if (!title) { shake(document.getElementById('reviewTitle')); showToast('Add a title!'); return; }
    if (body.length < 20) { shake(document.getElementById('reviewBody')); showToast('Write at least 20 characters!'); return; }

    const newReview = {
      name,
      title,
      body,
      rating: selectedRating,
      date: formatDate(new Date()),
      badge: 'JUST POSTED'
    };

    const grid = document.getElementById('reviewsGrid');
    const card = createReviewCard(newReview, 0);
    grid.insertBefore(card, grid.firstChild);

    form.classList.add('hidden');
    resetForm();
    showToast('Review posted! Thanks, Operator.');

    // Update count display
    updateReviewCount();
  });
}

function resetForm() {
  document.getElementById('reviewName').value = '';
  document.getElementById('reviewTitle').value = '';
  document.getElementById('reviewBody').value = '';
  selectedRating = 0;
  highlightStars(0);
}

function updateReviewCount() {
  const counts = document.querySelectorAll('.rating-count, .total-reviews');
  counts.forEach(el => {
    const current = parseInt(el.textContent.replace(/\D/g, ''));
    if (!isNaN(current)) {
      el.textContent = el.textContent.replace(/\d+/, current + 1);
    }
  });
}

// ===== ADD TO CART =====
function initAddToCart() {
  document.getElementById('addCartBtn').addEventListener('click', () => {
    cartCount++;
    document.querySelector('.cart-count').textContent = cartCount;

    const activeSize = document.querySelector('.size-btn.active');
    const activeColor = document.querySelector('.color-swatch.active');
    const size = activeSize ? activeSize.textContent : 'S';
    const color = activeColor ? activeColor.dataset.name : 'VOID BLACK';

    showToast(`Added: Tactical Street Jacket — ${size} / ${color}`);

    const btn = document.getElementById('addCartBtn');
    btn.textContent = 'ADDED ✓';
    btn.style.background = '#1a5c1a';
    setTimeout(() => {
      btn.textContent = 'ADD TO CART';
      btn.style.background = '';
    }, 2000);
  });
}

// ===== WISHLIST =====
function initWishlist() {
  const btn = document.getElementById('wishBtn');
  btn.addEventListener('click', () => {
    const active = btn.classList.toggle('active');
    btn.textContent = active ? '♥' : '♡';
    showToast(active ? 'Added to wishlist!' : 'Removed from wishlist.');
  });
}

// ===== HERO BUTTONS =====
function initHeroButtons() {
  document.getElementById('heroShopBtn').addEventListener('click', () => {
    document.getElementById('productSection').scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('heroReviewBtn').addEventListener('click', () => {
    document.getElementById('reviews').scrollIntoView({ behavior: 'smooth' });
  });
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.add('hidden'), 3000);
}

// ===== SCROLL ANIMATIONS =====
function animateOnScroll() {
  const targets = document.querySelectorAll(
    '.product-detail, .review-summary, .related-card, .section-header'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ===== ANIMATE BAR FILLS =====
function animateBars() {
  const bars = document.querySelectorAll('.bar-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target.style.width;
        entry.target.style.width = '0%';
        requestAnimationFrame(() => {
          setTimeout(() => { entry.target.style.width = target; }, 100);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(b => observer.observe(b));
}

// ===== HELPERS =====
function shake(el) {
  el.style.animation = 'none';
  el.style.borderColor = 'var(--red)';
  el.offsetHeight; // reflow
  el.style.animation = 'shakeX 0.4s ease';
  setTimeout(() => { el.style.animation = ''; }, 500);
}

function formatDate(d) {
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// Add shake keyframes dynamically
const style = document.createElement('style');
style.textContent = `
@keyframes shakeX {
  0%,100%{transform:translateX(0)}
  20%{transform:translateX(-6px)}
  40%{transform:translateX(6px)}
  60%{transform:translateX(-4px)}
  80%{transform:translateX(4px)}
}`;
document.head.appendChild(style);
