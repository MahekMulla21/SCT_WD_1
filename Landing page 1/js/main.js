// Handle nav scroll state + mobile menu toggle
(function () {
  const nav = document.getElementById("site-nav");
  if (!nav) return;

  const toggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  // Scroll handling (rAF)
  const threshold = 40;
  let lastY = window.scrollY || window.pageYOffset;
  let ticking = false;

  function onScroll() {
    lastY = window.scrollY || window.pageYOffset;
    requestTick();
  }
  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }
  function update() {
    if (lastY > threshold) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
    ticking = false;
  }
  update();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile toggle
  if (toggle && navMenu) {
    toggle.addEventListener("click", function () {
      const expanded = this.getAttribute("aria-expanded") === "true";
      this.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open");
    });

    // Close mobile nav when clicking a link
    navMenu.addEventListener("click", function (e) {
      const target = e.target;
      if (target && target.matches("a")) {
        // if mobile (small viewport) close menu
        if (window.innerWidth <= 720) {
          toggle.setAttribute("aria-expanded", "false");
          nav.classList.remove("open");
        }
      }
    });
  }

  // Set current year in footer
  try {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  } catch (e) {
    /* ignore */
  }
})();
