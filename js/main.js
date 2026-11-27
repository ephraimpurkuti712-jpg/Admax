/**
 * ============================================================================
 * ADMAX EDUCATION - MAIN INTERACTIVITY SCRIPT (Vanilla JS)
 * Handles:
 *  1. Sticky Header & Scroll-to-Top button
 *  2. Mobile Navigation Drawer & Accordion Submenus
 *  3. Hero Carousel Slider (autoplay, arrows, dots, swipe)
 *  4. Study Abroad Destinations Grid, Filter Tabs & Quick-View Modal
 *  5. Our Services Grid Rendering
 *  6. Testimonials Carousel Slider
 *  7. Interactive Consultation Inquiry Form
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initStickyHeaderAndGoTop();
  initMobileDrawer();
  renderHeroSlider();
  renderDestinations("*");
  initDestinationFilters();
  initDestinationModal();
  renderServices();
  renderTestimonials();
  initContactForm();
  initSmoothScroll();

  // Render Lucide icons after dynamic DOM insertion
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/* ==================== 1. STICKY HEADER & GO-TO-TOP ==================== */
function initStickyHeaderAndGoTop() {
  const header = document.getElementById("site-header");
  const headerPlaceholder = document.getElementById("header-spacer");
  const goTopBtn = document.getElementById("go-top-btn");

  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 100) {
      if (header && !header.classList.contains("is-sticky")) {
        if (headerPlaceholder) {
          headerPlaceholder.style.height = `${header.offsetHeight}px`;
        }
        header.classList.add("is-sticky");
      }
    } else if (header) {
      header.classList.remove("is-sticky");
      if (headerPlaceholder) {
        headerPlaceholder.style.height = "0px";
      }
    }

    if (goTopBtn) {
      goTopBtn.classList.toggle("is-visible", scrollY > 400);
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  if (goTopBtn) {
    goTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ==================== 2. MOBILE DRAWER & ACCORDIONS ==================== */
function initMobileDrawer() {
  const openBtn = document.getElementById("mobile-menu-open");
  const closeBtn = document.getElementById("mobile-menu-close");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("mobile-backdrop");

  if (!openBtn || !drawer || !backdrop) return;

  const openDrawer = () => {
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  // Accordion toggles inside mobile drawer
  const accordionTriggers = drawer.querySelectorAll("[data-mobile-toggle]");
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute("data-mobile-toggle");
      const submenu = document.getElementById(targetId);
      const chevron = trigger.querySelector(".mobile-chevron");

      if (!submenu) return;
      const isOpen = submenu.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      if (chevron) {
        chevron.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
      }
    });
  });

  // Close drawer when clicking a regular navigation link
  drawer.querySelectorAll("a[href^='#']:not([data-mobile-toggle])").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });
}

/* ==================== 3. HERO SLIDER ==================== */
function renderHeroSlider() {
  const container = document.getElementById("hero-slides-container");
  const dotsContainer = document.getElementById("hero-dots");
  const prevBtn = document.getElementById("hero-prev");
  const nextBtn = document.getElementById("hero-next");
  const sliderRoot = document.getElementById("hero-slider");

  if (!container || !dotsContainer || typeof HERO_SLIDES === "undefined") return;

  container.innerHTML = HERO_SLIDES.map(
    (slide, idx) => `
      <div class="hero-slide ${idx === 0 ? "is-active" : ""}" data-slide-index="${idx}" role="group" aria-roledescription="slide" aria-label="Slide ${idx + 1} of ${HERO_SLIDES.length}">
        <img src="${slide.image}" alt="${slide.alt}" class="absolute inset-0 w-full h-full object-cover object-center" />
        <div class="relative z-10 h-full max-w-[1200px] mx-auto px-4 flex items-center">
          <div class="hero-slide-content max-w-[690px]">
            <h2 class="font-space font-semibold text-white capitalize leading-none text-3xl sm:text-5xl lg:text-[60px] mb-5 drop-shadow-md">
              ${slide.title}
            </h2>
            <p class="font-space text-white/90 text-base sm:text-xl tracking-wide mb-7 max-w-xl">
              ${slide.subtitle}
            </p>
            <div class="flex flex-wrap items-center gap-4">
              <a href="#destinations" class="explore-btn">
                <span>Explore Destinations</span>
                <i class="fa-solid fa-chevron-right text-xs"></i>
              </a>
              <a href="#contact" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-white/80 text-white font-semibold text-sm uppercase tracking-wider hover:bg-white hover:text-[#014DB5] transition-colors">
                Free Counseling
              </a>
            </div>
          </div>
        </div>
      </div>
    `
  ).join("");

  dotsContainer.innerHTML = HERO_SLIDES.map(
    (_, idx) => `
      <button type="button" class="w-3 h-3 rounded-full transition-all ${idx === 0 ? "bg-white opacity-100 scale-110" : "bg-white/40 hover:bg-white/75"}" data-hero-dot="${idx}" aria-label="Go to slide ${idx + 1}"></button>
    `
  ).join("");

  const slides = container.querySelectorAll(".hero-slide");
  const dots = dotsContainer.querySelectorAll("[data-hero-dot]");
  let current = 0;
  let timer = null;

  const goToSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((el, i) => el.classList.toggle("is-active", i === current));
    dots.forEach((dot, i) => {
      dot.className = `w-3 h-3 rounded-full transition-all ${
        i === current ? "bg-white opacity-100 scale-110" : "bg-white/40 hover:bg-white/75"
      }`;
    });
  };

  const startAutoplay = () => {
    stopAutoplay();
    timer = setInterval(() => goToSlide(current + 1), 6500);
  };

  const stopAutoplay = () => {
    if (timer) clearInterval(timer);
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(current - 1);
      startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(current + 1);
      startAutoplay();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.getAttribute("data-hero-dot"));
      goToSlide(idx);
      startAutoplay();
    });
  });

  if (sliderRoot) {
    sliderRoot.addEventListener("mouseenter", stopAutoplay);
    sliderRoot.addEventListener("mouseleave", startAutoplay);

    // Basic touch swipe support
    let touchStartX = 0;
    sliderRoot.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    sliderRoot.addEventListener(
      "touchend",
      (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 45) {
          goToSlide(diff > 0 ? current + 1 : current - 1);
          startAutoplay();
        }
      },
      { passive: true }
    );
  }

  startAutoplay();
}

/* ==================== 4. DESTINATIONS GRID, FILTERS & MODAL ==================== */
function renderDestinations(filterRegion = "*") {
  const grid = document.getElementById("destinations-grid");
  if (!grid || typeof DESTINATIONS === "undefined") return;

  const items =
    filterRegion === "*"
      ? DESTINATIONS
      : DESTINATIONS.filter((dest) => dest.region === filterRegion);

  grid.innerHTML = items
    .map(
      (dest) => `
        <article class="destination-card cursor-pointer group" tabindex="0" role="button" data-destination-slug="${dest.slug}" aria-label="View study abroad details for ${dest.name}">
          <div class="destination-card-img" style="background-image: url('${dest.image}');"></div>
          <div class="px-5 pt-3 pb-2">
            <h3 class="destination-card-title font-space font-bold text-[16px] leading-[36px]">
              ${dest.name}
            </h3>
            <div class="mt-1">
              <span class="destination-tag-pill">${dest.tag}</span>
            </div>
          </div>
          <div class="destination-card-exp px-5 pb-4 flex flex-col justify-between flex-1">
            <p class="font-mulish text-[14px] leading-relaxed text-white line-clamp-5">
              ${dest.excerpt}
            </p>
            <div class="mt-3">
              <span class="block w-full text-center py-2 px-4 rounded-[9px] bg-[#c6c0a8] text-[#4b5b50] font-semibold text-sm shadow-[0_0_10px_#c6c0a8]">
                More Details
              </span>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function initDestinationFilters() {
  const filterBtns = document.querySelectorAll("[data-region-filter]");
  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const region = btn.getAttribute("data-region-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("bg-[#FD0000]", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("text-[#444444]", !active);
        b.classList.toggle("hover:bg-[#FD0000]", !active);
        b.classList.toggle("hover:text-white", !active);
      });
      renderDestinations(region);
    });
  });
}

function initDestinationModal() {
  const grid = document.getElementById("destinations-grid");
  const modal = document.getElementById("destination-modal");
  const closeModalBtn = document.getElementById("destination-modal-close");
  const modalBackdrop = document.getElementById("destination-modal-backdrop");
  const modalImg = document.getElementById("modal-dest-img");
  const modalTitle = document.getElementById("modal-dest-title");
  const modalExcerpt = document.getElementById("modal-dest-excerpt");
  const modalHighlights = document.getElementById("modal-dest-highlights");
  const modalInquireBtn = document.getElementById("modal-dest-inquire");
  const contactSubjectInput = document.getElementById("contact-subject");

  if (!grid || !modal) return;

  let activeCountryName = "";

  const openDestinationModal = (slug) => {
    const dest = DESTINATIONS.find((d) => d.slug === slug);
    if (!dest) return;
    activeCountryName = dest.name;
    modalImg.src = dest.image;
    modalImg.alt = dest.name;
    modalTitle.textContent = `Study in ${dest.name}`;
    modalExcerpt.textContent = dest.excerpt;
    modalHighlights.innerHTML = dest.highlights
      .map(
        (h) => `
        <li class="flex items-start gap-2.5 text-sm text-[#1c2539]">
          <i class="fa-solid fa-circle-check text-[#014DB5] mt-1"></i>
          <span>${h}</span>
        </li>
      `
      )
      .join("");

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  };

  grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-destination-slug]");
    if (card) {
      openDestinationModal(card.getAttribute("data-destination-slug"));
    }
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-destination-slug]");
      if (card) {
        e.preventDefault();
        openDestinationModal(card.getAttribute("data-destination-slug"));
      }
    }
  });

  // Also allow navbar Study Abroad links to open the corresponding destination modal
  document.querySelectorAll("[data-open-destination]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const slug = link.getAttribute("data-open-destination");
      openDestinationModal(slug);
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener("click", () => {
      closeModal();
      if (contactSubjectInput && activeCountryName) {
        contactSubjectInput.value = `Study Abroad Inquiry - ${activeCountryName}`;
      }
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

/* ==================== 5. OUR SERVICES GRID ==================== */
function renderServices() {
  const container = document.getElementById("services-grid");
  if (!container || typeof SERVICES === "undefined") return;

  container.innerHTML = SERVICES.map(
    (service) => `
      <div class="service-card rounded-md p-7 text-center flex flex-col">
        <div class="mx-auto w-[60px] h-[60px] rounded-full bg-[#014DB5]/10 border-2 border-[#014DB5] flex items-center justify-center text-[#014DB5]">
          <i data-lucide="${service.icon}" class="w-7 h-7"></i>
        </div>
        <hr class="my-4 border-gray-200" />
        <h3 class="font-space font-bold text-[20px] tracking-[1.5px] text-[#014DB5] mb-3">
          ${service.title}
        </h3>
        <p class="text-[15px] leading-relaxed text-[#014DB5] text-justify">
          ${service.description}
        </p>
      </div>
    `
  ).join("");
}

/* ==================== 6. TESTIMONIALS SLIDER ==================== */
function renderTestimonials() {
  const container = document.getElementById("testimonials-container");
  const dotsContainer = document.getElementById("testimonial-dots");
  const prevBtn = document.getElementById("testimonial-prev");
  const nextBtn = document.getElementById("testimonial-next");
  const wrapper = document.getElementById("testimonials-wrapper");

  if (!container || !dotsContainer || typeof TESTIMONIALS === "undefined") return;

  container.innerHTML = TESTIMONIALS.map(
    (item, idx) => `
      <div class="testimonial-slide ${idx === 0 ? "is-active" : ""}" data-testimonial-index="${idx}">
        <div class="flex justify-center py-3 mb-3">
          <img
            src="${item.avatar}"
            alt="${item.name}"
            class="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-white shadow-lg"
            loading="lazy"
          />
        </div>
        <div class="space-y-2.5 text-white/95 text-[13px] sm:text-[14px] italic font-normal leading-relaxed mb-4">
          ${item.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        </div>
        <h3 class="font-space text-[15px] font-semibold tracking-[2px] uppercase text-white mt-4">
          ${item.name}
        </h3>
        <p class="text-xs text-[#c6c0a8] tracking-wider uppercase mt-1">
          ${item.subtitle}
        </p>
      </div>
    `
  ).join("");

  dotsContainer.innerHTML = TESTIMONIALS.map(
    (_, idx) => `
      <button type="button" class="w-2.5 h-2.5 rounded-full transition-all ${idx === 0 ? "bg-white scale-125" : "bg-white/40 hover:bg-white/75"}" data-testimonial-dot="${idx}" aria-label="View testimonial ${idx + 1}"></button>
    `
  ).join("");

  const slides = container.querySelectorAll(".testimonial-slide");
  const dots = dotsContainer.querySelectorAll("[data-testimonial-dot]");
  let current = 0;
  let timer = null;

  const goToSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((el, i) => el.classList.toggle("is-active", i === current));
    dots.forEach((dot, i) => {
      dot.className = `w-2.5 h-2.5 rounded-full transition-all ${
        i === current ? "bg-white scale-125" : "bg-white/40 hover:bg-white/75"
      }`;
    });
  };

  const startAutoplay = () => {
    stopAutoplay();
    timer = setInterval(() => goToSlide(current + 1), 6000);
  };

  const stopAutoplay = () => {
    if (timer) clearInterval(timer);
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(current - 1);
      startAutoplay();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(current + 1);
      startAutoplay();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.getAttribute("data-testimonial-dot")));
      startAutoplay();
    });
  });

  if (wrapper) {
    wrapper.addEventListener("mouseenter", stopAutoplay);
    wrapper.addEventListener("mouseleave", startAutoplay);
  }

  startAutoplay();
}

/* ==================== 7. CONSULTATION / CONTACT FORM ==================== */
function initContactForm() {
  const form = document.getElementById("consultation-form");
  const statusBox = document.getElementById("form-status");
  if (!form || !statusBox) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#contact-name").value.trim();
    const email = form.querySelector("#contact-email").value.trim();
    const phone = form.querySelector("#contact-phone").value.trim();
    const subject = form.querySelector("#contact-subject").value.trim();
    const message = form.querySelector("#contact-message").value.trim();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !phone || !message) {
      statusBox.className =
        "mt-4 p-3.5 rounded-md bg-red-50 border border-[#FD0000] text-[#FD0000] text-sm font-medium";
      statusBox.textContent =
        "Please fill in your name, a valid email address, phone number, and message.";
      statusBox.classList.remove("hidden");
      return;
    }

    statusBox.className =
      "mt-4 p-4 rounded-md bg-emerald-50 border border-emerald-500 text-emerald-800 text-sm font-medium";
    statusBox.innerHTML = `Thank you, <strong>${name}</strong>! Your inquiry${
      subject ? ` regarding <strong>${subject}</strong>` : ""
    } has been received. Our Admax counselors will contact you shortly at <strong>${phone}</strong>.`;
    statusBox.classList.remove("hidden");
    form.reset();
  });
}

/* ==================== 8. SMOOTH SCROLL FOR HASH LINKS ==================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}
