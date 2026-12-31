// ============================================
//  CHAMPARAN VILLA — Main Script
// ============================================
//  Reads from config.js (CONFIG object) and
//  populates the entire website dynamically.
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  initAOS();
  populateAll();
  initNavbar();
  initMobileMenu();
  initLightbox();
  initContactForm();
  initWhatsAppLinks();
});

// ── Initialize AOS ──
function initAOS() {
  AOS.init({
    duration: 800,
    easing: "ease-out-cubic",
    once: true,
    offset: 80,
  });
}

// ══════════════════════════════════════════════
//  POPULATE PAGE FROM CONFIG
// ══════════════════════════════════════════════

function populateAll() {
  populateAnnouncement();
  populateSEO();
  populateHero();
  populateAbout();
  populateOffers();
  populateRooms();
  populateMenu();
  populatePartyHall();
  populateGallery();
  populateTestimonials();
  populateContact();
  populateFooter();
}

// ── Announcement Banner ──
function populateAnnouncement() {
  const banner = document.getElementById("announcement-banner");
  if (!CONFIG.announcement.enabled) {
    banner.style.display = "none";
    return;
  }
  banner.innerHTML = `
    <a href="${CONFIG.announcement.link}" class="announcement-banner block text-center py-2.5 px-4 text-dark text-sm font-semibold hover:opacity-90 transition-opacity">
      ${CONFIG.announcement.text}
      <i class="fa-solid fa-arrow-right ml-1 text-xs"></i>
    </a>
  `;
  // Adjust navbar position
  document.getElementById("navbar").style.top = "40px";
}

// ── SEO ──
function populateSEO() {
  if (CONFIG.seo) {
    document.title = CONFIG.seo.title;
    setMeta("description", CONFIG.seo.description);
    setMeta("keywords", CONFIG.seo.keywords);
  }
}

function setMeta(name, content) {
  const el = document.querySelector(`meta[name="${name}"]`);
  if (el) el.setAttribute("content", content);
}

// ── Hero ──
function populateHero() {
  const bg = document.getElementById("hero-bg");
  if (CONFIG.hotel.heroImage) {
    bg.style.backgroundImage = `url('${CONFIG.hotel.heroImage}')`;
  }
  setText("hero-tagline", CONFIG.hotel.tagline);
}

// ── About ──
function populateAbout() {
  if (CONFIG.hotel.aboutImage) {
    document.getElementById("about-image").src = CONFIG.hotel.aboutImage;
  }
  setText("about-text", CONFIG.hotel.description);

  // Stats mini cards
  const container = document.getElementById("stats-mini");
  if (container && CONFIG.stats) {
    container.innerHTML = CONFIG.stats
      .map(
        (s) => `
      <div class="text-center">
        <div class="text-gold font-heading font-bold text-xl">${s.number}</div>
        <div class="text-white/60 text-xs">${s.label}</div>
      </div>
    `
      )
      .join("");
  }
}

// ── Special Offers ──
function populateOffers() {
  const section = document.getElementById("offers");
  const navLink = document.getElementById("nav-offers-link");
  const mobileLink = document.getElementById("mobile-offers-link");

  if (!CONFIG.offers || !CONFIG.offers.enabled || !CONFIG.offers.items?.length) {
    if (section) section.style.display = "none";
    if (navLink) navLink.style.display = "none";
    if (mobileLink) mobileLink.style.display = "none";
    return;
  }

  setText("offers-subtitle", CONFIG.offers.subtitle);
  setText("offers-title", CONFIG.offers.title);
  setText("offers-desc", CONFIG.offers.description);

  const grid = document.getElementById("offers-grid");
  if (!grid) return;

  grid.innerHTML = CONFIG.offers.items
    .map(
      (offer, i) => `
    <div class="card-hover glass rounded-2xl p-7 gold-border-gradient flex flex-col justify-between relative overflow-hidden ${
      offer.featured ? "ring-1 ring-gold/40 shadow-[0_0_40px_rgba(212,175,55,0.12)]" : ""
    }" data-aos="fade-up" data-aos-delay="${i * 100}">

      <div>
        <!-- Top Badge & Discount -->
        <div class="flex items-center justify-between gap-2 mb-5">
          <span class="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
            offer.featured
              ? "bg-gradient-to-r from-gold-dark to-gold text-dark"
              : "bg-gold/10 text-gold border border-gold/25"
          }">
            <i class="fa-solid ${offer.icon || "fa-sparkles"}"></i> ${offer.badge}
          </span>
          <span class="text-gold font-heading font-bold text-lg">${offer.discount}</span>
        </div>

        <!-- Title & Description -->
        <h3 class="font-heading text-2xl font-bold text-white mb-3">${offer.title}</h3>
        <p class="text-white/60 text-sm leading-relaxed mb-6">${offer.description}</p>
      </div>

      <div>
        <!-- Promo Code & Validity -->
        <div class="flex items-center justify-between gap-3 bg-white/[0.03] border border-dashed border-gold/30 rounded-xl px-4 py-3 mb-5">
          <div>
            <span class="text-[10px] uppercase tracking-widest text-white/40 block">Promo Code</span>
            <span class="font-mono font-bold text-gold tracking-wider text-sm">${offer.code || "DIRECT"}</span>
          </div>
          ${
            offer.code
              ? `<button type="button" onclick="copyPromoCode('${offer.code}', this)"
                  class="text-xs text-white/70 hover:text-gold bg-white/5 hover:bg-gold/10 border border-white/10 rounded-lg px-3 py-1.5 transition-all">
                  <i class="fa-regular fa-copy mr-1"></i> Copy
                </button>`
              : ""
          }
        </div>

        <div class="flex items-center justify-between text-xs text-white/40 mb-5">
          <span><i class="fa-regular fa-calendar mr-1 text-gold/70"></i> ${offer.validTill}</span>
          <span>T&C Apply</span>
        </div>

        <button type="button" onclick="claimOffer(${i})" class="btn-gold w-full justify-center text-sm">
          <i class="fa-brands fa-whatsapp text-base"></i> Claim Offer
        </button>
      </div>
    </div>
  `
    )
    .join("");
}

function copyPromoCode(code, btn) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(code).catch(() => {});
  }
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-check text-gold mr-1"></i> Copied';
  setTimeout(() => {
    btn.innerHTML = original;
  }, 1800);
}

function claimOffer(index) {
  const offer = CONFIG.offers?.items?.[index];
  if (!offer) return;
  const message =
    offer.whatsappMessage ||
    `Hi! I'd like to claim the *${offer.title}* (${offer.discount}) at Champaran Villa.`;
  const url = `https://wa.me/${CONFIG.contact.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ── Rooms ──
function populateRooms() {
  const grid = document.getElementById("rooms-grid");
  if (!grid || !CONFIG.rooms) return;

  if (CONFIG.rooms.length === 1) {
    const room = CONFIG.rooms[0];
    grid.className = "max-w-5xl mx-auto";
    grid.innerHTML = `
      <div class="card-hover card-image-zoom rounded-2xl overflow-hidden bg-dark-card gold-border-gradient grid lg:grid-cols-2" data-aos="fade-up">
        <!-- Image -->
        <div class="relative min-h-[300px] lg:min-h-[400px] overflow-hidden">
          <img src="${room.image}" alt="${room.name}" class="w-full h-full object-cover" loading="lazy" />
          <div class="absolute top-4 right-4 glass rounded-full px-4 py-1.5 text-gold text-sm font-semibold">
            <i class="fa-solid fa-user mr-1"></i> ${room.capacity}
          </div>
          <div class="absolute top-4 left-4 bg-gradient-to-r from-gold-dark to-gold text-dark text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            ★ Premium Stay
          </div>
        </div>

        <!-- Content -->
        <div class="p-8 lg:p-10 flex flex-col justify-center">
          <div class="flex items-baseline justify-between mb-4">
            <h3 class="font-heading text-2xl sm:text-3xl font-bold text-white">${room.name}</h3>
            <div class="text-right">
              <span class="text-gold font-bold text-2xl">${room.price}</span>
              <span class="text-white/40 text-xs block">${room.priceNote}</span>
            </div>
          </div>

          <p class="text-white/60 text-base mb-6 leading-relaxed">${room.description}</p>

          <!-- Amenities -->
          <div class="flex flex-wrap gap-2 mb-8">
            ${room.amenities
              .map(
                (a) =>
                  `<span class="text-xs bg-white/5 border border-white/10 text-white/70 rounded-full px-3.5 py-1.5"><i class="fa-solid fa-check text-gold mr-1.5 text-[10px]"></i>${a}</span>`
              )
              .join("")}
          </div>

          <a href="#" onclick="bookRoom('${room.name}'); return false;" class="btn-gold w-full justify-center text-base">
            <i class="fa-solid fa-calendar-check"></i> Book Deluxe Room
          </a>
        </div>
      </div>
    `;
    return;
  }

  grid.className = "grid md:grid-cols-2 lg:grid-cols-3 gap-8";
  grid.innerHTML = CONFIG.rooms
    .map(
      (room, i) => `
    <div class="card-hover card-image-zoom rounded-2xl overflow-hidden bg-dark-card gold-border-gradient" data-aos="fade-up" data-aos-delay="${i * 100}">
      <!-- Image -->
      <div class="relative h-56 overflow-hidden">
        <img src="${room.image}" alt="${room.name}" class="w-full h-full object-cover" loading="lazy" />
        <div class="absolute top-4 right-4 glass rounded-full px-3 py-1 text-gold text-sm font-semibold">
          <i class="fa-solid fa-user mr-1"></i> ${room.capacity}
        </div>
      </div>

      <!-- Content -->
      <div class="p-6">
        <div class="flex items-baseline justify-between mb-3">
          <h3 class="font-heading text-xl font-bold text-white">${room.name}</h3>
          <div class="text-right">
            <span class="text-gold font-bold text-lg">${room.price}</span>
            <span class="text-white/40 text-xs block">${room.priceNote}</span>
          </div>
        </div>

        <p class="text-white/50 text-sm mb-4 leading-relaxed">${room.description}</p>

        <!-- Amenities -->
        <div class="flex flex-wrap gap-2 mb-5">
          ${room.amenities
            .map(
              (a) =>
                `<span class="text-xs bg-white/5 text-white/60 rounded-full px-3 py-1">${a}</span>`
            )
            .join("")}
        </div>

        <a href="#" onclick="bookRoom('${room.name}'); return false;" class="btn-gold w-full justify-center text-sm">
          <i class="fa-solid fa-calendar-check"></i> Book Now
        </a>
      </div>
    </div>
  `
    )
    .join("");
}

// ── Menu ──
let activeCategory = 0;

function populateMenu() {
  const tabs = document.getElementById("menu-tabs");
  const grid = document.getElementById("menu-grid");
  if (!tabs || !grid || !CONFIG.menu) return;

  const cats = CONFIG.menu.categories;

  // Render tabs
  tabs.innerHTML = cats
    .map(
      (cat, i) => `
    <button class="menu-tab px-4 py-2 text-sm font-medium rounded-lg ${
      i === 0 ? "active text-gold" : "text-white/60"
    } hover:text-gold transition-colors" onclick="switchMenuTab(${i})">
      <i class="fa-solid ${cat.icon} mr-1.5"></i> ${cat.name}
    </button>
  `
    )
    .join("");

  // Render items for first category
  renderMenuItems(0);

  // Set dining hours
  if (CONFIG.hours) {
    setText(
      "dining-hours",
      `Open daily · ${CONFIG.hours.restaurant.weekday}`
    );
  }
}

function switchMenuTab(index) {
  activeCategory = index;

  // Update tab styles
  document.querySelectorAll(".menu-tab").forEach((tab, i) => {
    tab.classList.toggle("active", i === index);
    tab.classList.toggle("text-gold", i === index);
    tab.classList.toggle("text-white/60", i !== index);
  });

  renderMenuItems(index);
}

function renderMenuItems(categoryIndex) {
  const grid = document.getElementById("menu-grid");
  const items = CONFIG.menu.categories[categoryIndex].items;

  // Fade-out, swap, fade-in
  grid.style.opacity = "0";
  grid.style.transform = "translateY(10px)";

  setTimeout(() => {
    grid.innerHTML = items
    .map(
      (item) => `
    <div class="glass rounded-xl p-5 gold-border-gradient flex items-start gap-4 group hover:bg-white/[0.03] transition-colors">
      <!-- Veg/Non-veg indicator -->
      <div class="shrink-0 mt-1">
        <div class="${item.veg ? "veg-badge" : "nonveg-badge"}"></div>
      </div>

      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between gap-2 mb-1">
          <h4 class="font-semibold text-white group-hover:text-gold transition-colors">
            ${item.name}
            ${item.bestseller ? '<span class="ml-2 text-[10px] bg-gold/20 text-gold px-2 py-0.5 rounded-full font-medium uppercase tracking-wider">★ Bestseller</span>' : ""}
          </h4>
          <span class="text-gold font-bold shrink-0">${item.price}</span>
        </div>
        <p class="text-white/40 text-sm">${item.description}</p>
      </div>
    </div>
  `
    )
    .join("");

    // Fade-in
    grid.style.opacity = "1";
    grid.style.transform = "translateY(0)";

    // Re-init AOS for new elements
    AOS.refresh();
  }, 150);
}

// ── Party Hall ──
function populatePartyHall() {
  const hall = CONFIG.partyHall;
  if (!hall) return;

  setText("hall-title", hall.name);
  setText("hall-desc", hall.description);
  setText("hall-capacity", hall.capacity);
  setText("hall-capacity-badge", hall.capacity);
  setText("hall-price", hall.priceRange);

  if (hall.image) {
    document.getElementById("hall-image").src = hall.image;
  }

  // Features
  const featuresEl = document.getElementById("hall-features");
  if (featuresEl) {
    featuresEl.innerHTML = hall.features
      .map(
        (f) => `
      <div class="flex items-center gap-2 text-white/60 text-sm">
        <i class="fa-solid fa-check text-gold text-xs"></i> ${f}
      </div>
    `
      )
      .join("");
  }

  // Events
  const eventsEl = document.getElementById("hall-events");
  if (eventsEl) {
    eventsEl.innerHTML = hall.events
      .map(
        (e) =>
          `<span class="text-xs bg-gold/10 text-gold border border-gold/20 rounded-full px-3 py-1">${e}</span>`
      )
      .join("");
  }
}

// ── Gallery ──
function populateGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid || !CONFIG.gallery) return;

  grid.innerHTML = CONFIG.gallery
    .map(
      (item, i) => `
    <div class="gallery-item rounded-xl overflow-hidden ${
      i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""
    }" data-aos="fade-up" data-aos-delay="${(i % 4) * 50}" onclick="openLightbox(${i})">
      <img src="${item.image}" alt="${item.caption}"
           class="w-full h-full object-cover ${
             i === 0 || i === 5 ? "min-h-[300px] md:min-h-[400px]" : "min-h-[200px]"
           }" loading="lazy" />
      <div class="gallery-overlay">
        <span class="text-white font-heading text-sm">${item.caption}</span>
      </div>
    </div>
  `
    )
    .join("");
}

// ── Testimonials ──
function populateTestimonials() {
  const container = document.getElementById("testimonials-grid");
  if (!container || !CONFIG.testimonials) return;

  container.innerHTML = CONFIG.testimonials
    .map(
      (t, i) => `
    <div class="glass rounded-xl p-6 gold-border-gradient" data-aos="fade-up" data-aos-delay="${i * 100}">
      <!-- Stars -->
      <div class="flex gap-1 mb-4">
        ${Array(t.rating)
          .fill('<i class="fa-solid fa-star text-gold text-sm"></i>')
          .join("")}
      </div>

      <!-- Quote -->
      <p class="text-white/70 text-sm leading-relaxed mb-5 italic">"${t.text}"</p>

      <!-- Author -->
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-gradient-to-br from-gold-dark to-gold flex items-center justify-center text-dark font-bold text-sm">
          ${t.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <div>
          <h4 class="text-white font-semibold text-sm">${t.name}</h4>
          <p class="text-white/40 text-xs"><i class="fa-solid fa-location-dot mr-1"></i>${t.location}</p>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

// ── Contact ──
function populateContact() {
  const c = CONFIG.contact;
  if (!c) return;

  setText("contact-address", c.address);
  setText("contact-phone", c.phone);
  setText("contact-email", c.email);

  setAttr("contact-phone", "href", `tel:${c.phoneRaw}`);
  setAttr("contact-email", "href", `mailto:${c.email}`);
  setAttr("contact-map-link", "href", c.mapLink);

  // Map
  const mapIframe = document.getElementById("contact-map");
  if (mapIframe) mapIframe.src = c.mapEmbedUrl;

  // Hours
  if (CONFIG.hours) {
    setText("contact-hours-wd", CONFIG.hours.restaurant.weekday);
    setText("contact-hours-bf", CONFIG.hours.breakfast);
    setText("contact-hours-ci", CONFIG.hours.checkIn);
    setText("contact-hours-co", CONFIG.hours.checkOut);
  }
}

// ── Footer ──
function populateFooter() {
  setText("footer-desc", CONFIG.hotel.shortDescription);
  setText("footer-address", CONFIG.contact.address);
  setText("footer-phone", CONFIG.contact.phone);
  setText("footer-email", CONFIG.contact.email);
  setText("footer-year", new Date().getFullYear());

  setAttr("footer-phone", "href", `tel:${CONFIG.contact.phoneRaw}`);
  setAttr("footer-email", "href", `mailto:${CONFIG.contact.email}`);

  if (CONFIG.hours) {
    setText("footer-hours", CONFIG.hours.restaurant.weekday);
    setText("footer-breakfast", CONFIG.hours.breakfast);
  }

  // Social links
  const socialEl = document.getElementById("footer-social");
  if (socialEl && CONFIG.social) {
    const socialIcons = {
      instagram: "fa-instagram",
      facebook: "fa-facebook-f",
      youtube: "fa-youtube",
      twitter: "fa-x-twitter",
    };

    socialEl.innerHTML = Object.entries(CONFIG.social)
      .filter(([_, url]) => url)
      .map(
        ([key, url]) => `
      <a href="${url}" target="_blank" rel="noopener"
         class="w-10 h-10 rounded-lg bg-white/5 hover:bg-gold/20 border border-white/10 hover:border-gold/30 flex items-center justify-center text-white/60 hover:text-gold transition-all">
        <i class="fa-brands ${socialIcons[key]}"></i>
      </a>
    `
      )
      .join("");
  }

  // Platform badges
  const platformsEl = document.getElementById("footer-platforms");
  if (platformsEl && CONFIG.platforms) {
    const platformNames = {
      zomato: "Zomato",
      swiggy: "Swiggy",
      airbnb: "Airbnb",
      bookingcom: "Booking.com",
      cleartrip: "Cleartrip",
    };

    const activePlatforms = Object.entries(CONFIG.platforms).filter(([_, url]) => url);

    if (activePlatforms.length > 0) {
      platformsEl.innerHTML = activePlatforms
        .map(
          ([key, url]) => `
        <a href="${url}" target="_blank" rel="noopener"
           class="text-xs bg-white/5 hover:bg-gold/10 border border-white/10 hover:border-gold/20 text-white/50 hover:text-gold rounded-full px-3 py-1.5 transition-all">
          ${platformNames[key] || key}
        </a>
      `
        )
        .join("");
    } else {
      platformsEl.innerHTML = Object.values(platformNames)
        .map(
          (name) => `
        <span class="text-xs bg-white/5 border border-white/10 text-white/30 rounded-full px-3 py-1.5 cursor-default" title="Coming soon">
          ${name} <span class="text-[10px] text-gold/40 ml-1">· Soon</span>
        </span>
      `
        )
        .join("");
    }
  }
}

// ══════════════════════════════════════════════
//  INTERACTIONS
// ══════════════════════════════════════════════

// ── Navbar Scroll ──
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const bannerHeight = CONFIG.announcement.enabled ? 40 : 0;

  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle("scrolled", scrolled);

    // Adjust top position when banner is present
    if (CONFIG.announcement.enabled) {
      navbar.style.top = scrolled ? "0" : `${bannerHeight}px`;
      const banner = document.getElementById("announcement-banner");
      if (banner) {
        banner.style.transform = scrolled ? `translateY(-100%)` : "translateY(0)";
        banner.style.transition = "transform 0.4s ease";
      }
    }

    // Highlight active section in nav
    highlightActiveNav();
  });
}

function highlightActiveNav() {
  const sections = ["about", "offers", "rooms", "dining", "party-hall", "gallery", "contact"];
  const scrollPos = window.scrollY + 200;

  sections.forEach((id) => {
    const section = document.getElementById(id);
    if (!section) return;

    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!link) return;

    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
}

// ── Mobile Menu ──
function initMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  const toggle = document.getElementById("menu-toggle");
  const close = document.getElementById("menu-close");

  toggle.addEventListener("click", () => menu.classList.add("open"));
  close.addEventListener("click", () => menu.classList.remove("open"));

  // Close on nav link click
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("open"));
  });
}

// ── Lightbox ──
let lightboxIndex = 0;

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  prevBtn.addEventListener("click", () => navigateLightbox(-1));
  nextBtn.addEventListener("click", () => navigateLightbox(1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") navigateLightbox(-1);
    if (e.key === "ArrowRight") navigateLightbox(1);
  });
}

function openLightbox(index) {
  lightboxIndex = index;
  updateLightboxImage();
  document.getElementById("lightbox").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("active");
  document.body.style.overflow = "";
}

function navigateLightbox(direction) {
  const total = CONFIG.gallery.length;
  lightboxIndex = (lightboxIndex + direction + total) % total;
  updateLightboxImage();
}

function updateLightboxImage() {
  const item = CONFIG.gallery[lightboxIndex];
  document.getElementById("lightbox-img").src = item.image;
  document.getElementById("lightbox-img").alt = item.caption;
  document.getElementById("lightbox-caption").textContent = item.caption;
}

// ── Contact Form → WhatsApp ──
function initContactForm() {
  const form = document.getElementById("contact-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("form-name").value;
    const phone = document.getElementById("form-phone").value;
    const interest = document.getElementById("form-interest").value;
    const message = document.getElementById("form-message").value;

    const interestLabels = {
      general: "General Inquiry",
      room: "Room Booking",
      dining: "Table Reservation",
      party: "Party Hall Booking",
    };

    let waMessage = `Hi! I'm ${name}.\n`;
    waMessage += `📞 My number: ${phone}\n`;
    waMessage += `🏷️ Interested in: ${interestLabels[interest]}\n`;
    if (message) waMessage += `💬 Message: ${message}\n`;
    waMessage += `\n— Sent from Champaran Villa Website`;

    const waUrl = `https://wa.me/${CONFIG.contact.whatsapp}?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, "_blank");
  });
}

// ── WhatsApp Links ──
function initWhatsAppLinks() {
  const waBase = `https://wa.me/${CONFIG.contact.whatsapp}?text=`;

  // Hero buttons
  setWhatsAppLink("hero-btn-room", CONFIG.whatsappMessages.roomBooking);
  setWhatsAppLink("hero-btn-table", CONFIG.whatsappMessages.tableReservation);
  setWhatsAppLink("hero-btn-party", CONFIG.whatsappMessages.partyHallBooking);

  // Nav book button
  setWhatsAppLink("nav-book-btn", CONFIG.whatsappMessages.general);
  setWhatsAppLink("mobile-book-btn", CONFIG.whatsappMessages.general);

  // Dining reserve button
  setWhatsAppLink("dining-reserve-btn", CONFIG.whatsappMessages.tableReservation);

  // Party hall book button
  setWhatsAppLink("hall-book-btn", CONFIG.whatsappMessages.partyHallBooking);

  // WhatsApp float
  const floatEl = document.getElementById("whatsapp-float");
  if (floatEl) {
    floatEl.href = `${waBase}${encodeURIComponent(CONFIG.whatsappMessages.general)}`;
    floatEl.target = "_blank";
  }
}

function setWhatsAppLink(id, message) {
  const el = document.getElementById(id);
  if (el) {
    el.href = `https://wa.me/${CONFIG.contact.whatsapp}?text=${encodeURIComponent(message)}`;
    el.target = "_blank";
  }
}

// Room-specific booking
function bookRoom(roomName) {
  const message = `Hi! I'd like to book the *${roomName}* at Champaran Villa. Please share availability and details. 🏨`;
  const url = `https://wa.me/${CONFIG.contact.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ══════════════════════════════════════════════
//  UTILITY HELPERS
// ══════════════════════════════════════════════

function setText(id, text) {
  const el = document.getElementById(id);
  if (el && text !== undefined) el.textContent = text;
}

function setAttr(id, attr, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined) el.setAttribute(attr, value);
}
