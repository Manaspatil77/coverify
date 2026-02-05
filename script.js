// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mainNav.classList.toggle('active');
  });
  
  // Close menu when clicking nav links
  const navLinks = mainNav.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mainNav.classList.remove('active');
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !mainNav.contains(e.target)) {
      navToggle.classList.remove('active');
      mainNav.classList.remove('active');
    }
  });
}

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Product Filters
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    
    // Update active button
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Filter products
    productCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Gallery Filters
const galleryFilters = document.querySelectorAll('.g-filter');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    
    galleryFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    galleryItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Lightbox functionality
const lightbox = document.getElementById('lb');
const lbImage = document.getElementById('lbImage');
const lbText = document.getElementById('lbText');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
const lbDownload = document.getElementById('lbDownload');

let currentIndex = 0;
let visibleItems = [];

function updateVisibleItems() {
  visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
}

function openLightbox(index) {
  updateVisibleItems();
  currentIndex = index;
  const item = visibleItems[currentIndex];
  const fullSrc = item.dataset.full;
  const caption = item.dataset.caption;
  
  lbImage.src = fullSrc;
  lbText.textContent = caption;
  lbDownload.href = fullSrc;
  lightbox.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.style.display = 'none';
  document.body.style.overflow = '';
}

function nextImage() {
  updateVisibleItems();
  currentIndex = (currentIndex + 1) % visibleItems.length;
  openLightbox(currentIndex);
}

function prevImage() {
  updateVisibleItems();
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  openLightbox(currentIndex);
}

// Gallery item click
galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    openLightbox(Array.from(visibleItems).indexOf(item));
  });
});

if (lbClose) lbClose.addEventListener('click', closeLightbox);
if (lbNext) lbNext.addEventListener('click', nextImage);
if (lbPrev) lbPrev.addEventListener('click', prevImage);

// Close lightbox on backdrop click
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target.classList.contains('lb-backdrop')) {
      closeLightbox();
    }
  });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'block') {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  }
});

// Shuffle gallery
const shuffleBtn = document.getElementById('shuffleBtn');
if (shuffleBtn) {
  shuffleBtn.addEventListener('click', () => {
    const grid = document.getElementById('gallery-grid');
    const items = Array.from(galleryItems);
    
    // Shuffle array
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    
    // Re-append in shuffled order
    items.forEach(item => grid.appendChild(item));
  });
}

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.style.background = 'linear-gradient(180deg, rgba(7,8,20,0.95), rgba(7,8,20,0.9))';
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.5)';
  } else {
    header.style.background = 'linear-gradient(180deg, rgba(7,8,20,0.85), rgba(7,8,20,0.4))';
    header.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});
