/* Mischa Wright Insurance Agency — Legacy Preview Interactions */
(function () {
  "use strict";

  // 1. Header scroll transition
  const header = document.querySelector(".site-header--over-hero");
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add("site-header--scrolled");
      } else {
        header.classList.remove("site-header--scrolled");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 2. Mobile drawer
  const toggleBtn = document.querySelector("[data-menu-open]");
  const closeBtn = document.querySelector("[data-menu-close]");
  const drawer = document.getElementById("mobile-drawer");

  const setDrawer = (open) => {
    if (!drawer || !toggleBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    toggleBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && closeBtn) closeBtn.focus();
    if (!open) toggleBtn.focus();
  };

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => setDrawer(true));
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener("click", () => setDrawer(false));
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
      setDrawer(false);
    }
  });

  // 3. FAQ Accordion
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  // 4. FAQ Category Filter
  const filterBtns = document.querySelectorAll("[data-faq-filter]");
  const faqItems = document.querySelectorAll("[data-faq-category]");
  if (filterBtns.length && faqItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-faq-filter");
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        faqItems.forEach((item) => {
          const itemCat = item.getAttribute("data-faq-category");
          item.hidden = cat !== "all" && itemCat !== cat;
        });
      });
    });
  }

  // 5. Preview-only forms (never submit)
  const previewForms = document.querySelectorAll("[data-preview-form]");
  previewForms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let notice = form.querySelector(".form-notice");
      if (!notice) {
        notice = document.createElement("div");
        notice.className = "form-notice";
        notice.setAttribute("role", "status");
        form.appendChild(notice);
      }
      notice.textContent =
        "Preview mode: this form is not live yet and nothing was sent. To schedule a 15-minute intro right now, use the Calendly link on this page or email Mischa@MrWrightInsures.com.";
    });
  });
})();
