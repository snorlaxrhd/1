const menuItems = {
  starters: [
    {
      name: "Citrus Carrot Salad",
      description: "Charred carrots, preserved lemon, almond crunch, orange blossom vinaigrette.",
      price: "$14",
    },
    {
      name: "Harissa Prawns",
      description: "Seared prawns with garlic, parsley, and smoked pepper butter.",
      price: "$18",
    },
    {
      name: "Warm Za'atar Flatbread",
      description: "House flatbread with whipped labneh, olives, and green herb oil.",
      price: "$12",
    },
  ],
  mains: [
    {
      name: "Saffron Lamb Tagine",
      description: "Slow-braised lamb shoulder, apricot, toasted sesame, and couscous.",
      price: "$34",
    },
    {
      name: "Atlantic Fish Chermoula",
      description: "Roasted seasonal fish, charmoula, fennel, olives, and lemon.",
      price: "$31",
    },
    {
      name: "Market Vegetable Bastilla",
      description: "Crisp pastry, spiced vegetables, herb salad, and date glaze.",
      price: "$27",
    },
  ],
  desserts: [
    {
      name: "Rose Milk Panna Cotta",
      description: "Silky cream, raspberry, pistachio, and dried rose petals.",
      price: "$12",
    },
    {
      name: "Honey Almond Briouat",
      description: "Crisp pastry with almond paste, orange zest, and cinnamon sugar.",
      price: "$10",
    },
    {
      name: "Dark Chocolate Meskouta",
      description: "Olive oil cake, cocoa nibs, espresso cream, and sea salt.",
      price: "$13",
    },
  ],
  drinks: [
    {
      name: "Mint Tea Ritual",
      description: "Fresh mint, green tea, and orange blossom poured tableside.",
      price: "$8",
    },
    {
      name: "Saffron Spritz",
      description: "Sparkling aperitif, saffron syrup, citrus, and rosemary.",
      price: "$15",
    },
    {
      name: "Medina Espresso Tonic",
      description: "Cold espresso, tonic, cardamom, and grapefruit peel.",
      price: "$9",
    },
  ],
};

const testimonials = [
  {
    quote: "Every course felt generous and precise. The lamb tagine alone is worth planning an evening around.",
    name: "Maya R.",
    role: "Local Guide",
  },
  {
    quote: "Beautiful room, polished service, and spices that unfold slowly instead of shouting.",
    name: "Daniel K.",
    role: "Food Editor",
  },
  {
    quote: "The best kind of special occasion place: elegant, warm, and completely unstuffy.",
    name: "Amina S.",
    role: "Guest Review",
  },
];

function initNavigation() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  const links = menu.querySelectorAll("a");

  const syncHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
  };

  const closeMenu = () => {
    toggle.classList.remove("is-open");
    menu.classList.remove("is-open");
    header.classList.remove("menu-active");
    document.body.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.classList.toggle("is-open");
    menu.classList.toggle("is-open", isOpen);
    header.classList.toggle("menu-active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });
  syncHeader();
}

function initScrollProgress() {
  const progress = document.querySelector("[data-scroll-progress]");

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progressValue = scrollable > 0 ? window.scrollY / scrollable : 0;
    progress.style.transform = `scaleX(${Math.min(progressValue, 1)})`;
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();
}

function initCursorGlow() {
  const glow = document.querySelector("[data-cursor-glow]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!glow || reducedMotion || !window.matchMedia("(pointer: fine)").matches) {
    if (glow) glow.hidden = true;
    return;
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    },
    { passive: true }
  );
}

function initHeroParallax() {
  const hero = document.querySelector(".hero");
  const content = document.querySelector(".hero-content");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!hero || !content || reducedMotion) return;

  const updateParallax = () => {
    const offset = Math.min(window.scrollY * 0.18, 90);
    content.style.transform = `translateY(${offset}px)`;
    content.style.opacity = String(Math.max(1 - window.scrollY / 620, 0.2));
  };

  window.addEventListener("scroll", updateParallax, { passive: true });
  updateParallax();
}

function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function initMenuFiltering() {
  const tabs = document.querySelectorAll("[data-category]");
  const grid = document.querySelector("[data-menu-grid]");

  const renderMenu = (category) => {
    grid.innerHTML = menuItems[category]
      .map(
        (item, index) => `
          <article class="menu-card" style="animation-delay: ${index * 90}ms">
            <div>
              <h3>${item.name}</h3>
              <p>${item.description}</p>
            </div>
            <div class="menu-card-footer">
              <span class="price">${item.price}</span>
              <span aria-hidden="true">Reserve pairing</span>
            </div>
          </article>
        `
      )
      .join("");
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((button) => {
        button.classList.remove("active");
        button.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderMenu(tab.dataset.category);
    });
  });

  renderMenu("starters");
}

function initTestimonials() {
  const quote = document.querySelector("[data-quote]");
  const reviewer = document.querySelector("[data-reviewer]");
  const reviewerRole = document.querySelector("[data-reviewer-role]");
  const dotsContainer = document.querySelector("[data-dots]");
  const prevButton = document.querySelector("[data-prev-review]");
  const nextButton = document.querySelector("[data-next-review]");
  const card = document.querySelector(".testimonial-card");
  let activeIndex = 0;
  let intervalId;

  testimonials.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show review ${index + 1}`);
    dot.addEventListener("click", () => {
      showTestimonial(index);
      restartRotation();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".dot");

  function showTestimonial(index) {
    activeIndex = (index + testimonials.length) % testimonials.length;
    const item = testimonials[activeIndex];

    card.classList.remove("is-switching");
    requestAnimationFrame(() => {
      card.classList.add("is-switching");
      setTimeout(() => {
        quote.textContent = `"${item.quote}"`;
        reviewer.textContent = item.name;
        reviewerRole.textContent = item.role;
        dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === activeIndex));
      }, 160);
    });
  }

  function next() {
    showTestimonial(activeIndex + 1);
  }

  function restartRotation() {
    clearInterval(intervalId);
    intervalId = setInterval(next, 6200);
  }

  prevButton.addEventListener("click", () => {
    showTestimonial(activeIndex - 1);
    restartRotation();
  });

  nextButton.addEventListener("click", () => {
    next();
    restartRotation();
  });

  showTestimonial(0);
  restartRotation();
}

function initLightbox() {
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImage = document.querySelector("[data-lightbox-image]");
  const closeButton = document.querySelector("[data-lightbox-close]");
  const galleryButtons = document.querySelectorAll(".gallery-item");

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImage.src = "";
    lightboxImage.alt = "";
  };

  galleryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightbox.hidden = false;
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

function initTiltCards() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

  const tiltTargets = document.querySelectorAll(".menu-card, .testimonial-card, .reservation-panel, .contact-panel");

  tiltTargets.forEach((target) => {
    target.addEventListener("pointermove", (event) => {
      const rect = target.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      target.style.transform = `perspective(900px) rotateX(${y * -3}deg) rotateY(${x * 4}deg) translateY(-3px)`;
    });

    target.addEventListener("pointerleave", () => {
      target.style.transform = "";
    });
  });
}

function initReservationForm() {
  const form = document.querySelector("[data-reservation-form]");
  const status = document.querySelector("[data-form-status]");
  const requiredFields = form.querySelectorAll("[required]");

  const setError = (field, message) => {
    const row = field.closest(".form-row");
    row.classList.toggle("invalid", Boolean(message));
    row.querySelector(".error-message").textContent = message;
  };

  const validateField = (field) => {
    if (!field.value.trim()) {
      setError(field, "This field is required.");
      return false;
    }

    if (field.type === "date") {
      const selected = new Date(`${field.value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        setError(field, "Please choose a future date.");
        return false;
      }
    }

    setError(field, "");
    return true;
  };

  requiredFields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.closest(".form-row").classList.contains("invalid")) validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = Array.from(requiredFields).every(validateField);

    status.classList.toggle("success", isValid);
    status.textContent = isValid
      ? "Thank you. Your reservation request has been received."
      : "Please complete the highlighted fields.";

    if (isValid) form.reset();
  });
}

function initRippleButtons() {
  document.querySelectorAll(".ripple-target").forEach((button) => {
    button.addEventListener("click", (event) => {
      const ripple = document.createElement("span");
      const rect = button.getBoundingClientRect();
      ripple.className = "ripple";
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      button.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });
}

function initNewsletter() {
  const form = document.querySelector(".newsletter-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollProgress();
  initCursorGlow();
  initHeroParallax();
  initScrollAnimations();
  initMenuFiltering();
  initTestimonials();
  initLightbox();
  initReservationForm();
  initRippleButtons();
  initNewsletter();
  initTiltCards();
});
