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

  // Audience switcher (Home): ARIA tabs, arrow keys, matching photo
  const switcher = document.querySelector("[data-audience-switcher]");
  if (switcher) {
    const tabs = Array.from(switcher.querySelectorAll('[role="tab"]'));
    const panels = Array.from(switcher.querySelectorAll('[role="tabpanel"]'));
    const photoSource = switcher.querySelector("[data-switcher-webp]");
    const photoImg = switcher.querySelector("[data-switcher-img]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const activate = (tab, moveFocus) => {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
      });
      const targetId = tab.getAttribute("aria-controls");
      panels.forEach((p) => {
        p.hidden = p.id !== targetId;
      });
      if (photoImg && tab.dataset.imgSrc) {
        const swap = () => {
          if (photoSource && tab.dataset.imgWebp) photoSource.srcset = tab.dataset.imgWebp;
          photoImg.src = tab.dataset.imgSrc;
          photoImg.alt = tab.dataset.imgAlt || "";
          photoImg.style.opacity = "1";
        };
        if (reduceMotion) {
          swap();
        } else {
          photoImg.style.opacity = "0.2";
          window.setTimeout(swap, 140);
        }
      }
      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activate(tab, false));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(idx + 1) % tabs.length];
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(idx - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          activate(next, true);
        }
      });
    });
  }


  // Preview-only color switcher. Remove at launch.
  (function () {
    var palettes = [
      { id: "a", name: "Pine & Brass", a: "#13251F", b: "#A68246" },
      { id: "b", name: "Tahoe Blue & Sand", a: "#12324A", b: "#C4A574" },
      { id: "c", name: "Sage & Cream", a: "#314036", b: "#EFE8D8" },
      { id: "d", name: "Slate & Terracotta", a: "#2A333C", b: "#B85A3C" }
    ];
    function current() {
      var p = document.documentElement.getAttribute("data-palette") || "a";
      return /^[abcd]$/.test(p) ? p : "a";
    }
    var box = document.createElement("div");
    function apply(id, updateUrl) {
      if (id === "a") document.documentElement.removeAttribute("data-palette");
      else document.documentElement.setAttribute("data-palette", id);
      try { localStorage.setItem("mrw-palette", id); } catch (e) {}
      if (updateUrl) {
        var url = new URL(location.href);
        url.searchParams.set("palette", id);
        history.replaceState(null, "", url.pathname + url.search + url.hash);
      }
      box.querySelectorAll(".palette-preview__swatch").forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-palette-choice") === id));
      });
    }
    box.className = "palette-preview";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Preview: color");
    var label = document.createElement("span");
    label.className = "palette-preview__label";
    label.textContent = "Preview: color";
    var sw = document.createElement("div");
    sw.className = "palette-preview__swatches";
    palettes.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "palette-preview__swatch";
      b.setAttribute("data-palette-choice", p.id);
      b.setAttribute("aria-label", p.name);
      b.title = p.name;
      b.style.setProperty("--swatch-a", p.a);
      b.style.setProperty("--swatch-b", p.b);
      b.addEventListener("click", function () { apply(p.id, true); });
      sw.appendChild(b);
    });
    box.appendChild(label);
    box.appendChild(sw);
    document.body.appendChild(box);
    apply(current(), false);
  })();

})();

/* Preview-only: alternate hero photo via ?hero=tahoe (remove at launch) */
(function () {
  try {
    if (new URLSearchParams(location.search).get('hero') !== 'tahoe') return;
    var pic = document.querySelector('img[src*="hero-tahoe-hike"]');
    if (!pic) return;
    var src = pic.parentElement.querySelector('source');
    if (src) src.srcset = 'images/carson-valley-dawn-2400.webp 2400w, images/carson-valley-dawn-1440.webp 1440w, images/carson-valley-dawn-800.webp 800w';
    pic.src = 'images/carson-valley-dawn.jpg';
    pic.alt = 'Golden-hour light over the Lake Tahoe shoreline and pines';
  } catch (e) {}
})();
