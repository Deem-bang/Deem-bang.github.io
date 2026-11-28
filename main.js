/* ==========================================================================
   Your Name — Portfolio interactions
   Vanilla JavaScript, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  const $  = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------ *
   * Theme
   * ------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = $("#themeToggle");
  const themeMeta = $("#themeColorMeta");
  const storageKey = "portfolio-theme";

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) { /* storage may be unavailable */ }
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#0b1020" : "#f7f9fd");
    if (themeToggle) {
      const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
    }
  }

  applyTheme(getInitialTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(storageKey, next); } catch (e) { /* ignore */ }
    });
  }

  /* ------------------------------------------------------------------ *
   * Toast helper
   * ------------------------------------------------------------------ */
  const toast = $("#toast");
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  /* ------------------------------------------------------------------ *
   * Header + back to top
   * ------------------------------------------------------------------ */
  const header = $("#siteHeader");
  const backToTop = $("#backToTop");

  function handleScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 20);
    if (backToTop) backToTop.classList.toggle("visible", y > 600);
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------ *
   * Mobile navigation
   * ------------------------------------------------------------------ */
  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");

  function closeMenu() {
    if (!navLinks || !navToggle) return;
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("menu-open");
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      document.body.classList.toggle("menu-open", isOpen);
    });

    $$("a", navLinks).forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", function (event) {
      if (!navLinks.classList.contains("open")) return;
      if (!navLinks.contains(event.target) && !navToggle.contains(event.target)) closeMenu();
    });
  }

  /* ------------------------------------------------------------------ *
   * Scroll reveal
   * ------------------------------------------------------------------ */
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

    revealItems.forEach((item, index) => {
      item.style.transitionDelay = (index % 4) * 70 + "ms";
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------ *
   * Active navigation link
   * ------------------------------------------------------------------ */
  const sections = $$("main section[id]");
  const navAnchors = $$(".nav-link");
  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navAnchors.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-35% 0px -60% 0px", threshold: 0 });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------ *
   * Typed hero subtitle
   * ------------------------------------------------------------------ */
  const typedText = $("#typedText");
  if (typedText && !prefersReducedMotion) {
    const roles = ["front-end developer", "creative technologist", "design-minded builder", "willing to learn"];
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    typedText.textContent = roles[0];

    function tick() {
      let delay = 85;
      const current = roles[roleIndex];

      if (deleting) {
        charIndex--;
        typedText.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          delay = 420; // brief pause before typing the next role
        }
      } else {
        const next = roles[roleIndex];
        charIndex++;
        typedText.textContent = next.slice(0, charIndex);
        if (charIndex === next.length) {
          deleting = true;
          delay = 1600; // let the finished role sit for a moment
        }
      }

      setTimeout(tick, delay);
    }

    setTimeout(tick, 1600);
  }

  /* ------------------------------------------------------------------ *
   * Project filtering
   * ------------------------------------------------------------------ */
  const filterButtons = $$(".filter-btn");
  const projectCards = $$(".project-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");
      filterButtons.forEach(function (btn) {
        const active = btn === button;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      projectCards.forEach(function (card) {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("filtered-out", !match);
      });
    });
  });

  /* ------------------------------------------------------------------ *
   * Project details modal
   * ------------------------------------------------------------------ */
  const modal = $("#projectModal");
  const modalContent = $("#modalContent");
  const modalClose = $(".modal-close");
  let lastFocused = null;

  function openModal(key) {
    const source = $('.project-details[data-details-content="' + key + '"]');
    if (!modal || !modalContent || !source) return;
    lastFocused = document.activeElement;
    modalContent.innerHTML = source.innerHTML;
    const modalTitle = $("h3", modalContent);
    if (modalTitle) modalTitle.id = "modalTitle";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  $$("[data-details]").forEach(function (button) {
    button.addEventListener("click", function () {
      openModal(button.getAttribute("data-details"));
    });
  });

  $$("[data-close-modal]").forEach(function (element) {
    element.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") { closeModal(); return; }
      if (event.key !== "Tab") return;

      const focusable = $$("button, [href], input, textarea, [tabindex]:not([tabindex='-1'])", modal)
        .filter((el) => !el.disabled && el.offsetParent !== null);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * Contact form validation + mailto fallback
   * ------------------------------------------------------------------ */
  const form = $("#contactForm");
  const contactEmail = "hello@example.com"; // <-- change this to your email

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      let valid = true;

      function validate(id, rule, message) {
        const input = $("#" + id, form);
        const group = input ? input.closest(".form-group") : null;
        if (!input || !group) return;
        const error = $("[data-error-for='" + id + "']", form);
        const okay = rule(input.value.trim());
        group.classList.toggle("invalid", !okay);
        if (error) error.textContent = okay ? "" : message;
        if (!okay) valid = false;
      }

      validate("name", (value) => value.length >= 2, "Please enter your name (at least 2 characters).");
      validate("email", (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), "Please enter a valid email address.");
      validate("subject", () => true, "");
      validate("message", (value) => value.length >= 10, "Please write at least 10 characters.");

      if (!valid) {
        const firstInvalid = $(".form-group.invalid input, .form-group.invalid textarea", form);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = $("#name", form).value.trim();
      const email = $("#email", form).value.trim();
      const subject = $("#subject", form).value.trim() || "New message from your portfolio";
      const message = $("#message", form).value.trim();
      const body = [
        "Hi,",
        "",
        message,
        "",
        "—",
        name,
        email
      ].join("\n");

      const mailto = "mailto:" + contactEmail +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      showToast("Opening your email app…");
      window.location.href = mailto;
    });

    $$("input, textarea", form).forEach(function (field) {
      field.addEventListener("input", function () {
        const group = field.closest(".form-group");
        if (group) group.classList.remove("invalid");
        const error = $("[data-error-for='" + field.id + "']", form);
        if (error) error.textContent = "";
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Copy email
   * ------------------------------------------------------------------ */
  const copyEmailButton = $("#copyEmail");
  if (copyEmailButton) {
    copyEmailButton.addEventListener("click", async function (event) {
      event.preventDefault();
      event.stopPropagation();
      try {
        await navigator.clipboard.writeText(contactEmail);
        showToast("Email copied to clipboard");
      } catch (e) {
        const input = document.createElement("textarea");
        input.value = contactEmail;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        try {
          document.execCommand("copy");
          showToast("Email copied to clipboard");
        } catch (err) {
          showToast("Couldn't copy — please select the address manually.");
        }
        document.body.removeChild(input);
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * Placeholder links (remove once you add your own URLs)
   * ------------------------------------------------------------------ */
  $$('a[href="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      showToast("Add your own link in index.html to activate this button.");
    });
  });

  /* ------------------------------------------------------------------ *
   * Footer year
   * ------------------------------------------------------------------ */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
