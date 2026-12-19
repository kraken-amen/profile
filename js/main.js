/* ============================================================
   Amen Ouertani — Portfolio
   Theme toggle, mobile menu, scroll reveal, rotating role text.
   Vanilla JS, no dependencies.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const stored = (() => {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null;
    }
  })();
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const initial = stored || (prefersLight ? "light" : "dark");
  root.setAttribute("data-theme", initial);

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* storage unavailable — ignore */
    }
  });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  // Close menu after tapping a link (mobile)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    // No IO support: show everything
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Rotating role text (smooth fade) ---------- */
  const rotator = document.querySelector("[data-rotate]");
  if (rotator) {
    const phrases = rotator.getAttribute("data-rotate").split(";").map((s) => s.trim());
    let i = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rotator.style.transition = "opacity 0.45s ease, transform 0.45s ease";
    if (!reduce && phrases.length > 1) {
      function next() {
        rotator.style.opacity = "0";
        rotator.style.transform = "translateY(8px)";
        setTimeout(() => {
          i = (i + 1) % phrases.length;
          rotator.innerHTML = phrases[i]; // phrases may contain &amp; entities
          rotator.style.opacity = "1";
          rotator.style.transform = "none";
          setTimeout(next, 2600);
        }, 450);
      }
      setTimeout(next, 2600);
    }
  }
})();
