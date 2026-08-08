/* ============================================================
   LENS & LIGHT PHOTOGRAPHY — script.js
   Complete JavaScript for all interactive functionality
   ============================================================ */

'use strict';

/* ============================================================
   ✏️ PORTFOLIO PHOTOS — CHANGE PHOTOS HERE
   -----------------------------------------------------------
   To add or change photos:
   1. Put your photo files inside the  images/  folder
   2. Update the image path, title, category below
   3. Set isNew: true  to show the "New" badge on a photo
   4. Save the file and refresh your browser

   Available categories:
   "wedding" | "pre-wedding" | "candid" | "birthday" | "house-warming" | "engagement"
   ============================================================ */

/* ============================================================
   ✏️ HERO SLIDESHOW — CHANGE HERO PHOTOS HERE
   -----------------------------------------------------------
   Add as many full-screen hero images as you like.
   They auto-rotate every 3 seconds with a smooth crossfade,
   and the user can navigate forward/back with the arrows or dots.

   Replace the URLs below with your own images:
     - Local file:  'Images/hero-1.jpg'
     - Or any URL:  'https://...'

   Recommended size: 1920 x 1080 (16:9, landscape).
   ============================================================ */
const heroSlides = [
  'Images/wedding-1.jpg',
  'Images/wedding-2.jpg',
  'Images/engagement-9.jpg',
  'Images/prewedding-6.jpg',
  'Images/prewedding-5.jpg',
  'Images/candid-6.jpg',
  'Images/video-thumb-2.JPG',
  'Images/video-thumb-3.JPG',
];

const portfolioItems = [
  {
    title: 'Bride',
    category: 'wedding',
    image: 'Images/wedding-1.jpg', // Change this path to replace photo
    isNew: true
  },
  {
    title: 'Beautiful couple',
    category: 'wedding',
    image: 'Images/wedding-2.jpg', // Change this path to replace photo
    isNew: true
  },
  {
    title: 'Bridal dreams come true',
    category: 'wedding',
    image: 'Images/wedding-3.jpg', // Change this path to replace photo
    isNew: true
  },
  {
    title: 'Every Love story is beautiful.',
    category: 'wedding',
    image: 'Images/wedding-4.jpg', // Change this path to replace photo
    isNew: true
  },
  {
    title: 'Journey of love',
    category: 'pre-wedding',
    image: 'Images/prewedding-5.jpg', // Change this path to replace photo
    isNew: true
  },
  {
    title: 'Together Forever',
    category: 'candid',
    image: 'Images/candid-6.jpg', // Change this path to replace photo
    isNew: true
  },
  {
    title: 'Make a Wish, Little One',
    category: 'birthday',
    image: 'Images/birthday-8.jpg', // Change this path to replace photo
    isNew: true
  },
  {
    title: 'The Promise of a Ring',
    category: 'engagement',
    image: 'Images/engagement-9.jpg', // Change this path to replace photo
    isNew: true
  },
  {
    title: 'Misty Morning Romance',
    category: 'pre-wedding',
    image: 'Images/prewedding-6.jpg', // Change this path to replace photo
    isNew: true
  },
  {
    title: 'Candid Moments',
    category: 'candid',
    image: 'Images/candid-7.jpg',
    isNew: true
  },
  {
    title: 'Pure Candid Joy',
    category: 'candid',
    image: 'Images/candid-10.JPG',
    isNew: true
  },
  {
    title: 'Engagement Bliss',
    category: 'engagement',
    image: 'Images/engagement-12.JPG',
    isNew: true
  },
];

/* ============================================================
   ✏️ VIDEOS — CHANGE VIDEOS HERE
   -----------------------------------------------------------
   To add or change videos:
   1. Put your video thumbnails inside  images/  folder
   2. Put your video files inside the   videos/  folder
   3. Update the paths below
   4. For YouTube/Vimeo: set videoType to "youtube" or "vimeo"
      and set video to the full YouTube/Vimeo URL
   5. For local MP4: set videoType to "local"
      and set video to the path like "videos/my-video.mp4"
   6. Save the file and refresh your browser

   VIDEO TYPE OPTIONS:
   "local"   → plays local MP4 file from videos/ folder
   "youtube" → embeds YouTube video (use full watch URL)
   "vimeo"   → embeds Vimeo video (use full vimeo.com URL)
   ============================================================ */
const videoItems = [
  {
    title: 'Arpitha & Yashas Abhi — Wedding Film',
    category: 'Wedding',
    thumbnail: 'Images/video-thumb-1.JPG', // Change this to your thumbnail image
    video: 'https://www.youtube.com/watch?v=2iTUQeXtJT0',    // Change this to your video file
    videoType: 'youtube'                      // "local" | "youtube" | "vimeo"
  },
  {
    title: 'Manjunath & Komal — Pre-Wedding',
    category: 'Pre-Wedding',
    thumbnail: 'Images/video-thumb-2.JPG', // Change this to your thumbnail image
    video: 'https://www.youtube.com/watch?v=mBbnv0Liopg', // Change this to your video file
    videoType: 'youtube'
  },
  {
    title: 'Anayra\'s Birthday Celebration',
    category: 'Birthday',
    thumbnail: 'Images/video-thumb-3.JPG', // Change this to your thumbnail image
    video: 'https://www.youtube.com/watch?v=PMGue4-mu2E',   // Change this to your video file
    videoType: 'youtube'
  },
  {
    title: 'Srinivas & Ramya — Engagement',
    category: 'Engagement',
    thumbnail: 'Images/video-thumb-4.JPG', // Change this to your thumbnail image
    video: 'https://www.youtube.com/watch?v=v-Sw0U8Bqf0', // Change this to your video file
    videoType: 'youtube'
  },
  // ✏️ EXAMPLE — YouTube video (uncomment to use):
  // {
  //   title: 'My YouTube Wedding Film',
  //   category: 'Wedding',
  //   thumbnail: 'images/yt-thumb.jpg',
  //   video: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID',
  //   videoType: 'youtube'
  // },
  //
  // ✏️ EXAMPLE — Vimeo video (uncomment to use):
  // {
  //   title: 'My Vimeo Wedding Film',
  //   category: 'Wedding',
  //   thumbnail: 'images/vimeo-thumb.jpg',
  //   video: 'https://vimeo.com/YOUR_VIDEO_ID',
  //   videoType: 'vimeo'
  // },
];

/* ============================================================
   FALLBACK IMAGES (used when local image files don't exist yet)
   These are Unsplash placeholder images so the site looks great
   before you add your own photos.
   ============================================================ */
const fallbackImages = [
  'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',
  'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&q=80',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
  'https://images.unsplash.com/photo-1521747116042-5a810fda9664?w=800&q=80',
  'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80',
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&q=80',
  'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80',
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&q=80',
  'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
  'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80',
];

const fallbackThumbs = [
  'Images/video-thumb-1.JPG',
  'Images/video-thumb-2.JPG',
  'Images/video-thumb-3.JPG',
  'Images/video-thumb-4.JPG',
];

/* ============================================================
   DOM REFERENCES
   ============================================================ */
const navbar         = document.getElementById('navbar');
const hamburger      = document.getElementById('hamburger');
const mobileMenu     = document.getElementById('mobileMenu');
const mobileClose    = document.getElementById('mobileClose');
const mobileOverlay  = document.getElementById('mobileOverlay');
const mobileLinks    = document.querySelectorAll('.mobile-menu__link, .mobile-menu__cta');
const heroScroll     = document.getElementById('heroScroll');
const heroParticles  = document.getElementById('heroParticles');
const portfolioGrid  = document.getElementById('portfolioGrid');
const filterBtns     = document.querySelectorAll('.filter-btn');
const videoGrid      = document.getElementById('videoGrid');
const lightbox       = document.getElementById('lightbox');
const lightboxOverlay= document.getElementById('lightboxOverlay');
const lightboxClose  = document.getElementById('lightboxClose');
const lightboxPrev   = document.getElementById('lightboxPrev');
const lightboxNext   = document.getElementById('lightboxNext');
const lightboxImg    = document.getElementById('lightboxImg');
const lightboxTitle  = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxCounter  = document.getElementById('lightboxCounter');
const videoModal     = document.getElementById('videoModal');
const videoModalOverlay = document.getElementById('videoModalOverlay');
const videoModalClose   = document.getElementById('videoModalClose');
const videoPlayer    = document.getElementById('videoPlayer');
const videoSource    = document.getElementById('videoSource');
const videoIframe    = document.getElementById('videoIframe');
const videoTitleEl   = document.getElementById('videoTitle');
const videoCategoryEl = document.getElementById('videoCategory');
const contactForm    = document.getElementById('contactForm');
const navLinks       = document.querySelectorAll('.navbar__link');

/* ============================================================
   1. NAVBAR — Transparent on top, dark on scroll
   ============================================================ */
function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll(); // run on load

/* ============================================================
   2. ACTIVE NAV LINK — Highlight link based on scroll position
   ============================================================ */
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.navbar__link[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ============================================================
   3. SMOOTH SCROLL for all anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ============================================================
   4. MOBILE HAMBURGER MENU
   ============================================================ */
function openMobileMenu() {
  mobileMenu.classList.add('open');
  mobileOverlay.classList.add('visible');
  hamburger.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  mobileOverlay.classList.remove('visible');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMobileMenu() : openMobileMenu();
});
mobileClose.addEventListener('click', closeMobileMenu);
mobileOverlay.addEventListener('click', closeMobileMenu);
mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

/* ============================================================
   5. HERO SCROLL BUTTON
   ============================================================ */
if (heroScroll) {
  heroScroll.addEventListener('click', () => {
    document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
  });
}

/* ============================================================
   6. HERO PARTICLES (floating bokeh effect)
   ============================================================ */
function createParticles() {
  if (!heroParticles) return;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 8 + 3;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 5 + 4}s;
      animation-delay: ${Math.random() * 4}s;
      opacity: ${Math.random() * 0.5 + 0.2};
    `;
    heroParticles.appendChild(p);
  }
}
createParticles();

/* ============================================================
   7. HERO PARALLAX on scroll
   ============================================================ */
const heroBgImg = document.querySelector('.hero__slide.is-active .hero__bg-img');
function heroParallax() {
  const activeImg = document.querySelector('.hero__slide.is-active .hero__bg-img');
  if (!activeImg) return;
  const scrollY = window.scrollY;
  activeImg.style.transform = `scale(1.05) translateY(${scrollY * 0.25}px)`;
}
window.addEventListener('scroll', heroParallax, { passive: true });

/* ============================================================
   8. PORTFOLIO — Render & Filter
   ============================================================ */
let currentFilter = 'all';
let filteredItems  = [...portfolioItems];

function getImageSrc(item, index) {
  // Use fallback Unsplash image if local path likely doesn't exist
  // (In production these local paths will work once you add your photos)
  //return fallbackImages[index % fallbackImages.length];
  // ↑ Once you add real photos, change this line to:
  // return item.image;
  return item.image;
}

function renderPortfolio() {
  portfolioGrid.innerHTML = '';
  filteredItems = currentFilter === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === currentFilter);

  filteredItems.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.dataset.index = i;

    const imgSrc = getImageSrc(item, portfolioItems.indexOf(item));

    card.innerHTML = `
      <img
        src="${imgSrc}"
        alt="${item.title}"
        class="photo-card__img"
        loading="lazy"
        onerror="this.src='${fallbackImages[i % fallbackImages.length]}'"
      />
      <div class="photo-card__overlay">
        <div class="photo-card__view">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          View Gallery
        </div>
        <div class="photo-card__name">${item.title}</div>
      </div>
      <span class="photo-card__cat">${formatCategory(item.category)}</span>
      ${item.isNew ? '<span class="photo-card__new">✦ New</span>' : ''}
    `;

    card.addEventListener('click', () => openLightbox(i));
    portfolioGrid.appendChild(card);

    // Stagger animation
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'scale(1)';
    }, i * 60);
  });
}

function formatCategory(cat) {
  const map = {
    'wedding': 'Wedding',
    'pre-wedding': 'Pre-Wedding',
    'candid': 'Candid',
    'birthday': 'Birthday',
    'house-warming': 'House Warming',
    'engagement': 'Engagement'
  };
  return map[cat] || cat;
}

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderPortfolio();
  });
});

renderPortfolio(); // initial render

/* ============================================================
   9. LIGHTBOX
   ============================================================ */
let currentLightboxIndex = 0;

function openLightbox(index) {
  currentLightboxIndex = index;
  updateLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  lightbox.focus();
}

function closeLightboxModal() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const item  = filteredItems[currentLightboxIndex];
  //const imgSrc = fallbackImages[portfolioItems.indexOf(item) % fallbackImages.length];
  const imgSrc = item.image;
  lightboxImg.src  = imgSrc;
  lightboxImg.alt  = item.title;
  lightboxTitle.textContent    = item.title;
  lightboxCategory.textContent = formatCategory(item.category);
  lightboxCounter.textContent  = `${currentLightboxIndex + 1} / ${filteredItems.length}`;
}

function lightboxNavPrev() {
  currentLightboxIndex = (currentLightboxIndex - 1 + filteredItems.length) % filteredItems.length;
  updateLightbox();
}
function lightboxNavNext() {
  currentLightboxIndex = (currentLightboxIndex + 1) % filteredItems.length;
  updateLightbox();
}

lightboxClose.addEventListener('click', closeLightboxModal);
lightboxOverlay.addEventListener('click', closeLightboxModal);
lightboxPrev.addEventListener('click', lightboxNavPrev);
lightboxNext.addEventListener('click', lightboxNavNext);

// Keyboard navigation for lightbox
document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('open')) {
    if (e.key === 'ArrowLeft')  lightboxNavPrev();
    if (e.key === 'ArrowRight') lightboxNavNext();
    if (e.key === 'Escape')     closeLightboxModal();
  }
  if (videoModal.classList.contains('open')) {
    if (e.key === 'Escape') closeVideoModal();
  }
});

/* ============================================================
   10. VIDEOS — Render
   ============================================================ */
function getThumbSrc(item, index) {
  return item.thumbnail;
}

function renderVideos() {
  videoGrid.innerHTML = '';
  videoItems.forEach((item, i) => {
    const thumbSrc = getThumbSrc(item, i);
    const card = document.createElement('div');
    card.className = 'video-card';

    card.innerHTML = `
      <img
        src="${thumbSrc}"
        alt="${item.title}"
        class="video-card__thumb"
        loading="lazy"
        onerror="this.src='${fallbackThumbs[i % fallbackThumbs.length]}'"
      />
      <div class="video-card__overlay"></div>
      <div class="video-card__play">
        <div class="video-card__play-btn">
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </div>
      </div>
      <div class="video-card__info">
        <div class="video-card__cat">${item.category}</div>
        <div class="video-card__title">${item.title}</div>
      </div>
      <div class="video-card__film">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/>
        </svg>
      </div>
    `;

    card.addEventListener('click', () => openVideoModal(i));
    videoGrid.appendChild(card);
  });
}

renderVideos();

/* ============================================================
   11. VIDEO MODAL
   ============================================================ */
function getYouTubeEmbed(url) {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?.*?v=|embed\/|shorts\/|v\/))([a-zA-Z0-9_-]{11})(?:[&?#\s]|$)/);
  if (!match) return null;

  const params = new URLSearchParams({
    autoplay: '1',
    rel: '0',
    playsinline: '1',
    modestbranding: '1'
  });

  // Add origin only on http(s) pages; file:// has no valid origin and can trigger errors.
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    params.set('origin', window.location.origin);
  }

  return `https://www.youtube-nocookie.com/embed/${match[1]}?${params.toString()}`;
}

function getVimeoEmbed(url) {
  const match = url.match(/vimeo\.com\/(\d+)/);
  return match ? `https://player.vimeo.com/video/${match[1]}?autoplay=1` : null;
}

function getYouTubeWatchUrl(url) {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?.*?v=|embed\/|shorts\/|v\/))([a-zA-Z0-9_-]{11})(?:[&?#\s]|$)/);
  return match ? `https://www.youtube.com/watch?v=${match[1]}` : url;
}

function openVideoModal(index) {
  const item = videoItems[index];
  videoTitleEl.textContent    = item.title;
  videoCategoryEl.textContent = item.category;

  const isLocalFile = window.location.protocol === 'file:';

  // On file:// pages, external embeds may fail with YouTube Error 153 due missing referrer.
  if (isLocalFile && (item.videoType === 'youtube' || item.videoType === 'vimeo')) {
    const targetUrl = item.videoType === 'youtube' ? getYouTubeWatchUrl(item.video) : item.video;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    if (typeof showToast === 'function') {
      showToast('Video opened in new tab. Use Live Server for in-site playback.', 'error', 2800);
    }
    return;
  }

  // Reset both players
  videoPlayer.style.display = 'block';
  videoIframe.style.display = 'none';
  videoIframe.src = '';
  videoSource.src = '';
  videoPlayer.load();

  if (item.videoType === 'youtube') {
    const embedUrl = getYouTubeEmbed(item.video);
    if (embedUrl) {
      videoIframe.src = embedUrl;
      videoIframe.style.display = 'block';
      videoPlayer.style.display = 'none';
    }
  } else if (item.videoType === 'vimeo') {
    const embedUrl = getVimeoEmbed(item.video);
    if (embedUrl) {
      videoIframe.src = embedUrl;
      videoIframe.style.display = 'block';
      videoPlayer.style.display = 'none';
    }
  } else {
    // local MP4 video
    videoSource.src = item.video;
    videoPlayer.load();
    videoPlayer.play().catch(() => {}); // autoplay (may be blocked by browser)
  }

  videoModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  videoModal.classList.remove('open');
  document.body.style.overflow = '';
  // Stop all playback
  videoPlayer.pause();
  videoPlayer.src = '';
  videoSource.src = '';
  videoIframe.src = '';
}

videoModalClose.addEventListener('click', closeVideoModal);
videoModalOverlay.addEventListener('click', closeVideoModal);

/* ============================================================
   12. CONTACT FORM — Validation + Alert (static site)
   ============================================================ */
function validateField(id, errorId, validator, message) {
  const field = document.getElementById(id);
  const error = document.getElementById(errorId);
  if (!validator(field.value)) {
    field.classList.add('error');
    error.textContent = message;
    return false;
  }
  field.classList.remove('error');
  error.textContent = '';
  return true;
}

function clearFieldError(id, errorId) {
  const field = document.getElementById(id);
  const error = document.getElementById(errorId);
  field.classList.remove('error');
  error.textContent = '';
}

// Live validation — clear error when user starts typing
['name', 'email', 'phone', 'service', 'message'].forEach(id => {
  const field = document.getElementById(id);
  if (field) {
    field.addEventListener('input', () => clearFieldError(id, `${id}Error`));
    field.addEventListener('change', () => clearFieldError(id, `${id}Error`));
  }
});

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent page reload

    // Validate all fields
    const isNameValid    = validateField('name',    'nameError',    v => v.trim().length > 1, 'Please enter your full name');
    const isEmailValid   = validateField('email',   'emailError',   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address');
    const isPhoneValid   = validateField('phone',   'phoneError',   v => v.trim().length > 5, 'Please enter your phone number');
    const isServiceValid = validateField('service', 'serviceError', v => v !== '', 'Please select a service type');
    const isMessageValid = validateField('message', 'messageError', v => v.trim().length > 10, 'Please provide more details (min. 10 characters)');

    if (!isNameValid || !isEmailValid || !isPhoneValid || !isServiceValid || !isMessageValid) {
      return; // Stop if any field is invalid
    }

    // Collect form values
    const name      = document.getElementById('name').value.trim();
    const email     = document.getElementById('email').value.trim();
    const phone     = document.getElementById('phone').value.trim();
    const service   = document.getElementById('service').value;
    const eventDate = document.getElementById('eventDate') ? document.getElementById('eventDate').value : '';
    const message   = document.getElementById('message').value.trim();

    // Build WhatsApp message
    const text = [
      '📸 *New Booking Enquiry — Renuka Studio*',
      '',
      `👤 *Name:* ${name}`,
      `📧 *Email:* ${email}`,
      `📞 *Phone:* ${phone}`,
      `🎯 *Service:* ${service}`,
      eventDate ? `📅 *Event Date:* ${eventDate}` : '',
      `💬 *Message:* ${message}`
    ].filter(Boolean).join('\n');

    // Your WhatsApp number in international format (no + or spaces)
    const whatsappNumber = '919916675762';
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    // Open WhatsApp with pre-filled message
    window.open(whatsappURL, '_blank');

    contactForm.reset();
  });
}

/* ============================================================
   13. SCROLL REVEAL ANIMATIONS
   ============================================================ */
function setupScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Stagger children if the element contains cards
          const cards = entry.target.querySelectorAll('.service-card, .photo-card, .video-card, .about__stat');
          if (cards.length > 0) {
            cards.forEach((card, i) => {
              setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
              }, i * 80);
            });
          }

          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));
}

// Setup initial styles for stagger children
document.querySelectorAll('.service-card, .about__stat').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1)';
});

setupScrollReveal();

/* ============================================================
   14. COUNTER ANIMATION (stats numbers)
   ============================================================ */
function animateCounter(el, target, suffix) {
  const duration = 1800;
  const start = performance.now();

  function step(timestamp) {
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counters = [
  { selector: '.hero__stat-value',  values: [500, 15, 2500, 50000], suffixes: ['+', '+', '+', '+'] },
];

function setupCounters() {
  const heroStats = document.querySelectorAll('.hero__stat-value');
  const targets   = [500, 15, 2500, 150];
  const suffixes  = ['+ ', '+ ', '+ ', 'K+'];

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        heroStats.forEach((el, i) => {
          animateCounter(el, targets[i], suffixes[i]);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.hero__stats');
  if (statsSection) observer.observe(statsSection);
}
setupCounters();

/* ============================================================
   15. IMAGE ERROR FALLBACK
   All images automatically fall back to Unsplash placeholders
   This is already handled inline via onerror attributes
   ============================================================ */

/* ============================================================
   16. FOOTER LINKS — Smooth scroll
   ============================================================ */
document.querySelectorAll('.footer__link[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ============================================================
   INIT — Log project info
   ============================================================ */
console.log('%c📷 Lens & Light Photography', 'color: #C9A84C; font-size: 18px; font-weight: bold;');
console.log('%cWebsite loaded successfully!', 'color: #888; font-size: 12px;');


/* ============================================================
   17. PRELOADER — Hide on full page load
   ============================================================ */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('loaded'), 350);
    setTimeout(() => preloader.remove(), 1100);
  }
});
// Safety fallback: hide after 3.5s even if 'load' never fires
setTimeout(() => {
  const p = document.getElementById('preloader');
  if (p && !p.classList.contains('loaded')) p.classList.add('loaded');
}, 3500);


/* ============================================================
   18. SCROLL PROGRESS BAR
   ============================================================ */
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  if (!scrollProgress) return;
  const h = document.documentElement;
  const total = h.scrollHeight - h.clientHeight;
  const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
  scrollProgress.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();


/* ============================================================
   19. BACK TO TOP BUTTON
   ============================================================ */
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
  window.addEventListener('scroll', () => {
    backToTopBtn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof showToast === 'function') showToast('↑ Moving to top', 'success', 1400);
  });
}


/* ============================================================
   20. TOAST NOTIFICATIONS
   ============================================================ */
function showToast(message, type = 'success', duration = 3500) {
  const toast = document.getElementById('toast');
  const msg   = document.getElementById('toastMsg');
  if (!toast || !msg) return;
  msg.textContent = message;
  toast.classList.remove('error');
  if (type === 'error') toast.classList.add('error');
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), duration);
}

// Hook into the existing contact form to show a friendly toast
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    // The original handler already calls preventDefault and validates.
    // We only show a toast AFTER validation passes (run after the original).
    setTimeout(() => {
      // If any field still has .error class, treat as failed validation.
      const hasError = contactForm.querySelector('.form-input.error');
      if (hasError) {
        showToast('Please correct the highlighted fields', 'error');
      } else {
        showToast('Opening WhatsApp with your message…');
      }
    }, 0);
  });
}


/* ============================================================
   21. PORTFOLIO — Empty state when filter has no matches
   ============================================================ */
(function attachEmptyState() {
  if (!portfolioGrid) return;
  const observer = new MutationObserver(() => {
    const hasItems = portfolioGrid.querySelector('.photo-card');
    let empty = portfolioGrid.querySelector('.portfolio__empty');
    if (!hasItems && !empty) {
      const div = document.createElement('div');
      div.className = 'portfolio__empty';
      div.textContent = 'No photos in this category yet — check back soon.';
      portfolioGrid.appendChild(div);
    } else if (hasItems && empty) {
      empty.remove();
    }
  });
  observer.observe(portfolioGrid, { childList: true });
})();


/* ============================================================
   22. LIGHTBOX — Touch swipe + image zoom + disable right-click
   ============================================================ */
if (lightbox) {
  let touchStartX = 0;
  let touchStartY = 0;
  lightbox.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    if (!touchStartX) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) lightboxNavNext(); else lightboxNavPrev();
    }
    touchStartX = 0;
  }, { passive: true });
}

if (lightboxImg) {
  lightboxImg.addEventListener('click', () => {
    lightboxImg.classList.toggle('zoomed');
  });
  // Reset zoom whenever user navigates or closes
  ['lightboxPrev', 'lightboxNext', 'lightboxClose', 'lightboxOverlay'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => lightboxImg.classList.remove('zoomed'));
  });
  document.addEventListener('keydown', (e) => {
    if (['ArrowLeft', 'ArrowRight', 'Escape'].includes(e.key)) {
      lightboxImg.classList.remove('zoomed');
    }
  });
  // Lightly discourage saving (does not prevent screenshots)
  lightboxImg.addEventListener('contextmenu', (e) => e.preventDefault());
  lightboxImg.addEventListener('dragstart', (e) => e.preventDefault());
}


/* ============================================================
   23. ACTIVE NAV — Include new sections (FAQ etc.)
   The existing updateActiveNav already iterates section[id],
   so FAQ is picked up automatically. No change needed.
   ============================================================ */


/* ============================================================
   24. CLOSE OTHER FAQ ITEMS WHEN ONE OPENS (accordion behavior)
   ============================================================ */
document.querySelectorAll('.faq__item').forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      document.querySelectorAll('.faq__item').forEach(other => {
        if (other !== item) other.open = false;
      });
    }
  });
});


/* ============================================================
   25. PREVENT NAVBAR FLICKER — set scrolled state ASAP
   ============================================================ */
if (window.scrollY > 60) navbar.classList.add('scrolled');


/* ============================================================
   26. DARK / LIGHT THEME TOGGLE
   (initial theme is set inline in <head> to prevent flash)
   ============================================================ */
(function themeToggleSetup() {
  const root        = document.documentElement;
  const btn         = document.getElementById('themeToggle');
  const btnMobile   = document.getElementById('themeToggleMobile');
  const mobileIcon  = btnMobile ? btnMobile.querySelector('.mobile-menu__theme-icon') : null;
  const mobileLabel = btnMobile ? btnMobile.querySelector('.mobile-menu__theme-label') : null;

  function syncMobileLabel() {
    if (!mobileIcon || !mobileLabel) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    // Show what clicking will switch TO (the action)
    mobileIcon.textContent  = isLight ? '☾' : '☀';
    mobileLabel.textContent = isLight ? 'Switch to Dark Theme' : 'Switch to White Theme';

    // Update floating button tooltip + aria-label too
    const tip = btn ? btn.querySelector('.theme-toggle__tip') : null;
    if (tip) tip.textContent = isLight ? 'Switch to Dark' : 'Switch to White';
    if (btn) btn.setAttribute('aria-label', isLight ? 'Switch to Dark Theme' : 'Switch to White Theme');
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('rs-theme', theme); } catch (e) {}
    syncMobileLabel();
    showToast(theme === 'light' ? '☀ Switched to White Theme' : '☾ Switched to Dark Theme', 'success', 1600);
  }

  function toggle() {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    setTheme(next);
  }

  if (btn)       btn.addEventListener('click', toggle);
  if (btnMobile) btnMobile.addEventListener('click', toggle);

  // Follow OS preference changes IF user hasn't manually chosen
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    mq.addEventListener && mq.addEventListener('change', e => {
      if (!localStorage.getItem('rs-theme')) {
        root.setAttribute('data-theme', e.matches ? 'light' : 'dark');
        syncMobileLabel();
      }
    });
  }

  syncMobileLabel();
})();


/* ============================================================
   27. HERO SLIDESHOW — auto-rotate every 3s + prev/next + dots
   ============================================================ */
(function heroSlideshowSetup() {
  const stage = document.getElementById('heroSlideshow');
  if (!stage || !Array.isArray(heroSlides) || heroSlides.length === 0) return;

  const dots    = document.getElementById('heroDots');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  const overlay = stage.querySelector('.hero__overlay');

  const INTERVAL_MS    = 3000;   // ⏱  Change auto-rotate speed here
  const TRANSITION_MS  = 1200;   // 🎞  Crossfade duration

  let current = 0;
  let timer   = null;
  let isHover = false;

  // Build slide elements
  heroSlides.forEach((src, i) => {
    const slide = document.createElement('div');
    slide.className = 'hero__slide' + (i === 0 ? ' is-active' : '');
    slide.style.transitionDuration = TRANSITION_MS + 'ms';
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Renuka Studio Photography ' + (i + 1);
    img.className = 'hero__bg-img';
    img.loading = i === 0 ? 'eager' : 'lazy';
    img.decoding = 'async';
    slide.appendChild(img);
    stage.insertBefore(slide, overlay || null);

    // Dot indicator
    if (dots) {
      const dot = document.createElement('button');
      dot.className = 'hero__dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      dot.addEventListener('click', () => { goTo(i, true); });
      dots.appendChild(dot);
    }
  });

  const slideEls = stage.querySelectorAll('.hero__slide');
  const dotEls   = dots ? dots.querySelectorAll('.hero__dot') : [];

  function goTo(index, userTriggered) {
    if (index === current) return;
    const next = (index + slideEls.length) % slideEls.length;
    slideEls[current].classList.remove('is-active');
    slideEls[next].classList.add('is-active');
    if (dotEls[current]) dotEls[current].classList.remove('is-active');
    if (dotEls[next])    dotEls[next].classList.add('is-active');
    current = next;
    if (userTriggered) restartTimer();
  }

  function nextSlide() { goTo(current + 1); }
  function prevSlide() { goTo(current - 1); }

  function startTimer() {
    stopTimer();
    timer = setInterval(() => { if (!isHover) nextSlide(); }, INTERVAL_MS);
  }
  function stopTimer()    { if (timer) { clearInterval(timer); timer = null; } }
  function restartTimer() { stopTimer(); startTimer(); }

  // Wire up arrows
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); restartTimer(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); restartTimer(); });

  // Keyboard nav when hero is in view
  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('open') || videoModal.classList.contains('open')) return;
    if (window.scrollY > window.innerHeight * 0.7) return; // only while hero is visible
    if (e.key === 'ArrowLeft')  { prevSlide(); restartTimer(); }
    if (e.key === 'ArrowRight') { nextSlide(); restartTimer(); }
  });

  // Pause on hover (desktop)
  stage.addEventListener('mouseenter', () => { isHover = true;  });
  stage.addEventListener('mouseleave', () => { isHover = false; });

  // Touch swipe (mobile)
  let touchStartX = 0;
  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (!touchStartX) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) nextSlide(); else prevSlide();
      restartTimer();
    }
    touchStartX = 0;
  }, { passive: true });

  // Pause when tab is hidden, resume when shown
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTimer(); else startTimer();
  });

  startTimer();
})();

/*
=================================================================

  ██╗  ██╗ ██████╗ ██╗    ██╗    ████████╗ ██████╗
  ██║  ██║██╔═══██╗██║    ██║    ╚══██╔══╝██╔═══██╗
  ███████║██║   ██║██║ █╗ ██║       ██║   ██║   ██║
  ██╔══██║██║   ██║██║███╗██║       ██║   ██║   ██║
  ██║  ██║╚██████╔╝╚███╔███╔╝       ██║   ╚██████╔╝
  ╚═╝  ╚═╝ ╚═════╝  ╚══╝╚══╝        ╚═╝    ╚═════╝

  CHANGE PHOTOS AND VIDEOS — COMPLETE GUIDE
  =========================================

  STEP 1 — Add your photos:
  ─────────────────────────
  Put your photo files inside the  images/  folder.
  Recommended format: JPG or WebP
  Recommended size: 1200×900px for portfolio grid

  STEP 2 — Add your videos:
  ──────────────────────────
  Put your video files inside the  videos/  folder.
  Recommended format: MP4 (H.264 codec)

  STEP 3 — Open script.js and find the portfolioItems array:
  ───────────────────────────────────────────────────────────
  Change the image, title, and category for each photo.

  EXAMPLE — Change a photo:
  {
    title: "My New Wedding Shoot",
    category: "wedding",
    image: "images/my-new-photo.jpg",   ← put your file here
    isNew: true                          ← shows "New" badge
  }

  Available photo categories:
  "wedding" | "pre-wedding" | "candid" | "birthday" | "house-warming" | "engagement"

  STEP 4 — Find the videoItems array and change videos:
  ──────────────────────────────────────────────────────

  EXAMPLE — Local MP4 video:
  {
    title: "My New Wedding Film",
    category: "Wedding",
    thumbnail: "images/my-video-thumbnail.jpg",
    video: "videos/my-wedding-video.mp4",
    videoType: "local"
  }

  EXAMPLE — YouTube video:
  {
    title: "My YouTube Film",
    category: "Wedding",
    thumbnail: "images/my-thumbnail.jpg",
    video: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
    videoType: "youtube"
  }

  EXAMPLE — Vimeo video:
  {
    title: "My Vimeo Film",
    category: "Wedding",
    thumbnail: "images/my-thumbnail.jpg",
    video: "https://vimeo.com/YOUR_VIDEO_ID",
    videoType: "vimeo"
  }

  STEP 5 — Enable your real images:
  ───────────────────────────────────
  Find the getImageSrc() function (line ~130 in this file).
  Change:   return fallbackImages[index % fallbackImages.length];
  To:       return item.image;

  Find the getThumbSrc() function.
  Change:   return fallbackThumbs[index % fallbackThumbs.length];
  To:       return item.thumbnail;

  STEP 6 — Save script.js and refresh your browser.

  HOW TO RUN THE WEBSITE:
  ════════════════════════
  Option A: Double-click index.html to open in browser
  Option B: Use VS Code Live Server extension (recommended)
             → Right-click index.html → "Open with Live Server"

  CONTACT FORM:
  =════════════
  This is a static website — the form does NOT send emails.
  To enable real email sending, integrate one of these:
  • EmailJS   → https://emailjs.com  (free, no backend needed)
  • Formspree → https://formspree.io (free tier available)
  • Web3Forms → https://web3forms.com

=================================================================
*/
