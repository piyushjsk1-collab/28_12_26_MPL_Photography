document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();

  // Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navBackdrop = document.getElementById("navBackdrop");

  const closeMenu = () => {
    navLinks?.classList.remove("open");
    menuToggle?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");
    navBackdrop?.classList.remove("open");
    document.body.style.overflow = "";
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      navBackdrop?.classList.toggle("open", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });
    navBackdrop?.addEventListener("click", closeMenu);
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  // Active Navbar link highlight
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage) link.classList.add("active");
  });

  // Sticky Header Effect
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 30);
    }, { passive: true });
  }

  // Scroll Reveal Animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("visible"));
  }

  // Portfolio Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;
        galleryItems.forEach(item => {
          const category = item.dataset.category;
          if (filter === "all" || category === filter) {
            item.style.display = "block";
            setTimeout(() => item.classList.add("show"), 10);
          } else {
            item.classList.remove("show");
            item.style.display = "none";
          }
        });
      });
    });
  }

  // Contact Form -> Direct WhatsApp Redirect with single config
  const inquiryForm = document.getElementById("inquiryForm");
  if (inquiryForm) {
    inquiryForm.addEventListener("submit", e => {
      e.preventDefault();
      window.open(getWhatsAppUrl(), "_blank", "noopener,noreferrer");
    });
  }
});

function applySiteConfig() {
  if (typeof SITE_CONFIG === "undefined") return;

  const waUrl = getWhatsAppUrl();

  // Bind ALL WhatsApp buttons/links ([data-wa]) to the exact same number & message
  document.querySelectorAll("[data-wa]").forEach(el => {
    if (el.tagName === "A") {
      el.href = waUrl;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    } else {
      el.addEventListener("click", () => window.open(waUrl, "_blank", "noopener,noreferrer"));
    }
  });

  // Make ALL content images (hero, cards, gallery, about) clickable -> WhatsApp redirect
  document.querySelectorAll("img").forEach(img => {
    if (img.closest("a")) return;
    img.classList.add("wa-clickable-img");
    img.setAttribute("role", "button");
    img.setAttribute("tabindex", "0");
    img.setAttribute("title", "Chat on WhatsApp");
    img.addEventListener("click", () => window.open(waUrl, "_blank", "noopener,noreferrer"));
    img.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }
    });
  });

  // Bind Email
  document.querySelectorAll("[data-email]").forEach(el => {
    if (el.tagName === "A") el.href = `mailto:${SITE_CONFIG.email}`;
    el.textContent = SITE_CONFIG.email;
  });

  // Bind Address & Hours
  document.querySelectorAll("[data-address]").forEach(el => el.textContent = SITE_CONFIG.address);
  document.querySelectorAll("[data-hours]").forEach(el => el.textContent = SITE_CONFIG.workingHours);

  // Bind Brand Name
  document.querySelectorAll("[data-brand]").forEach(el => el.textContent = SITE_CONFIG.brandName);

  // Bind Social Links
  document.querySelectorAll("[data-social]").forEach(el => {
    const network = el.getAttribute("data-social");
    if (SITE_CONFIG.social && SITE_CONFIG.social[network]) {
      el.href = SITE_CONFIG.social[network];
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }
  });

  // Update footer year
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}
