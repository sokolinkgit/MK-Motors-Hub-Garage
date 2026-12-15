/* ==========================================================================
   Tyrell Automotive — Nairobi, Kenya
   "Strictly in the Business of Delivering Dreams."
   Interactive Engine (Pure Vanilla JavaScript)
   - 2.0s Minimized Live Showcase Slideshow
   - 3-Toggle Marketplace: Import with Tyrell Automotive | Locally Used Cars | Showrooms
   - Import Request Form, Showrooms Directory & Commission Registration Form
   - Locally Used Filters, Compare Tray, Deposit Estimator & Sell/Trade-In Modal
   ========================================================================== */

(function () {
  "use strict";

  const CFG = window.TYRELL_CONFIG;
  const SLIDES = window.HERO_SLIDES || [];
  const IMPORTS = window.IMPORT_CATALOG || [];
  const SHOWROOMS = window.SHOWROOMS || [];
  const CARS = window.CARS_INVENTORY || [];

  let activePortalTab = "import";

  const TAB_META = {
    import: {
      heading: "Import with Tyrell Automotive",
      sub: "Source directly from Japan, UK, UAE, or South Africa — with transparent cost breakdowns, clearing, and finance & insurance partner options."
    },
    local: {
      heading: "Locally Used Cars",
      sub: "Filter ready-to-view Kenyan-registered vehicles across Tyrell Automotive and partner showrooms—and request a quote in one tap."
    },
    showrooms: {
      heading: "Partner Showrooms & Commission Network",
      sub: "Browse different showrooms across Nairobi—or register your own showroom to sell vehicles through Tyrell Automotive on commission."
    }
  };

  /* Helpers */
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildWhatsAppUrl(message) {
    return "https://wa.me/" + CFG.whatsappIntl + "?text=" + encodeURIComponent(message);
  }

  function buildMailtoUrl(subject, body) {
    return (
      "mailto:" +
      CFG.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body)
    );
  }

  let toastTimeout = null;
  function showToast(text) {
    const el = document.getElementById("toastMsg");
    if (!el) return;
    el.textContent = text;
    el.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.classList.add("hidden");
    }, 3400);
  }

  function fmtKm(km) {
    return Math.round(km / 1000) + "k km";
  }

  function fmtKes(amount) {
    return "KES " + Math.round(amount).toLocaleString();
  }

  function copyText(val) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(
        () => showToast("Copied: " + val),
        () => fallbackCopy(val)
      );
    } else {
      fallbackCopy(val);
    }
  }

  function fallbackCopy(val) {
    const ta = document.createElement("textarea");
    ta.value = val;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied: " + val);
    } catch (_) {
      showToast(val);
    }
    document.body.removeChild(ta);
  }

  /* Compact SVG Icons */
  const ICONS = {
    engine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="8" width="18" height="10" rx="2"/><path d="M7 8V5h4v3M12 12h4"/></svg>',
    fuel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 20V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v15"/><path d="M15 10h2a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M3 20h13"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="6" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="12" cy="18" r="2"/><path d="M6 8v8M12 8v8M18 8v4H6"/></svg>',
    road: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 20L9 4h6l4 16"/><path d="M12 7v2M12 13v2M12 18v2"/></svg>',
    drive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="7" cy="7" r="3"/><circle cx="17" cy="7" r="3"/><circle cx="7" cy="17" r="3"/><circle cx="17" cy="17" r="3"/><path d="M10 7h4M10 17h4M12 7v10"/></svg>',
    plate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 12h12"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    whatsapp: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.83-4.21-4.97-4.4-.15-.19-1.19-1.58-1.19-3.02 0-1.44.75-2.14 1.02-2.44.27-.29.59-.37.78-.37.19 0 .39.01.56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38z"/></svg>'
  };

  /* Modal helper */
  function openModal(html, wide) {
    const modal = document.getElementById("genericModal");
    const card = document.getElementById("genericModalCard");
    const body = document.getElementById("genericModalBody");
    if (!modal || !body || !card) return;
    card.classList.toggle("wide", Boolean(wide));
    body.innerHTML = html;
    modal.classList.remove("hidden");
  }

  /* ========================================================================
     1. SCROLL PROGRESS, COUNTERS, REVEAL & SCROLL SPY
     ======================================================================== */
  function updateActiveNav(currentSection) {
    const targetNav = currentSection === "cars" ? activePortalTab : currentSection;
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-nav") === targetNav);
    });
  }

  function initScrollFeatures() {
    const progressBar = document.getElementById("scrollProgressBar");
    const header = document.getElementById("siteHeader");
    const sections = Array.from(document.querySelectorAll("section[id]"));

    function updateOnScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (progressBar) progressBar.style.width = pct.toFixed(1) + "%";
      if (header) header.classList.toggle("scrolled", scrollTop > 20);

      let currentId = "home";
      const offset = scrollTop + 160;
      for (const sec of sections) {
        if (sec.offsetTop <= offset) {
          currentId = sec.id;
        }
      }
      updateActiveNav(currentId);
    }

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            updateOnScroll();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
    updateOnScroll();

    // Animated counters
    document.querySelectorAll("[data-count-to]").forEach((el) => {
      const target = parseInt(el.getAttribute("data-count-to"), 10);
      if (!target || typeof window.requestAnimationFrame !== "function") return;
      const duration = 850;
      const startTime = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = String(target);
        }
      }
      window.requestAnimationFrame(step);
    });

    // Progressive reveal
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("visible"));
    }
  }

  /* ========================================================================
     2. HERO MINIMIZED LIVE WINDOW SLIDESHOW (2.0s CADENCE)
     ======================================================================== */
  function initHeroMiniSlideshow() {
    if (!SLIDES.length) return;

    SLIDES.forEach((s) => {
      const pre = new Image();
      pre.src = s.image;
    });

    const stageEl = document.getElementById("miniStage");
    const badgeTopEl = document.getElementById("miniBadgeTop");
    const imgEl = document.getElementById("miniSlideImg");
    const typeEl = document.getElementById("miniSlideType");
    const subtagEl = document.getElementById("miniSlideSubtag");
    const counterEl = document.getElementById("miniSlideCounter");
    const titleEl = document.getElementById("miniSlideTitle");
    const captionEl = document.getElementById("miniSlideCaption");
    const dotsWrap = document.getElementById("miniSlideDots");
    const progressEl = document.getElementById("miniProgressFill");
    const prevBtn = document.getElementById("miniPrevBtn");
    const nextBtn = document.getElementById("miniNextBtn");
    const pauseBtn = document.getElementById("miniPauseBtn");
    const pipBtn = document.getElementById("miniPipBtn");
    const miniWindow = document.getElementById("heroMiniWindow");

    let currentIdx = 0;
    let isPaused = false;
    let timerId = null;

    SLIDES.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "mini-dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", "View slide " + (idx + 1));
      dot.addEventListener("click", () => {
        currentIdx = idx;
        renderSlide(currentIdx);
        restartTimer();
      });
      dotsWrap.appendChild(dot);
    });

    function restartProgressBar() {
      if (!progressEl) return;
      progressEl.classList.remove("animating");
      if (!isPaused) {
        void progressEl.offsetWidth;
        progressEl.classList.add("animating");
      }
    }

    function renderSlide(idx) {
      const slide = SLIDES[idx];
      if (!slide) return;

      if (stageEl) {
        stageEl.style.background = slide.bg || "#09131f";
      }
      if (badgeTopEl) {
        badgeTopEl.classList.toggle("hidden", Boolean(slide.hideOverlay));
      }
      imgEl.classList.toggle("fit-contain", slide.fit === "contain");
      imgEl.classList.add("entering");
      imgEl.src = slide.image;
      imgEl.alt = slide.title;
      requestAnimationFrame(() => {
        setTimeout(() => imgEl.classList.remove("entering"), 30);
      });

      typeEl.textContent = slide.type;
      subtagEl.textContent = slide.tag;
      counterEl.textContent =
        String(idx + 1).padStart(2, "0") + " / " + String(SLIDES.length).padStart(2, "0");
      titleEl.textContent = slide.title;
      captionEl.textContent = slide.caption;

      Array.from(dotsWrap.children).forEach((d, i) => {
        d.classList.toggle("active", i === idx);
      });

      restartProgressBar();
    }

    function stepSlide(delta) {
      currentIdx = (currentIdx + delta + SLIDES.length) % SLIDES.length;
      renderSlide(currentIdx);
    }

    function restartTimer() {
      clearInterval(timerId);
      if (!isPaused) {
        timerId = setInterval(() => stepSlide(1), CFG.heroSlideshowIntervalMs);
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        stepSlide(-1);
        restartTimer();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        stepSlide(1);
        restartTimer();
      });
    }

    pauseBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      pauseBtn.textContent = isPaused ? "Play 2s" : "Pause";
      if (isPaused) {
        clearInterval(timerId);
        progressEl.classList.remove("animating");
      } else {
        restartProgressBar();
        restartTimer();
      }
    });

    pipBtn.addEventListener("click", () => {
      const floating = miniWindow.classList.toggle("floating-pip");
      pipBtn.textContent = floating ? "Dock" : "Float";
    });

    renderSlide(0);
    restartTimer();
  }

  /* ========================================================================
     3. 3-TOGGLE MARKETPLACE SWITCHER
        ("import" | "local" | "showrooms")
     ======================================================================== */
  function switchPortalTab(tabKey, scrollToSection, updateHash) {
    const valid = ["import", "local", "showrooms"];
    const nextTab = valid.includes(tabKey) ? tabKey : "import";
    activePortalTab = nextTab;

    const btnMap = {
      import: document.getElementById("tabImportBtn"),
      local: document.getElementById("tabLocalBtn"),
      showrooms: document.getElementById("tabShowroomsBtn")
    };
    const panelMap = {
      import: document.getElementById("panelImport"),
      local: document.getElementById("panelLocal"),
      showrooms: document.getElementById("panelShowrooms")
    };

    valid.forEach((k) => {
      const isSelected = k === nextTab;
      if (btnMap[k]) {
        btnMap[k].classList.toggle("active", isSelected);
        btnMap[k].setAttribute("aria-selected", String(isSelected));
      }
      if (panelMap[k]) {
        panelMap[k].classList.toggle("hidden", !isSelected);
      }
    });

    const headingEl = document.getElementById("marketplaceHeading");
    const subEl = document.getElementById("marketplaceSub");
    if (headingEl && TAB_META[nextTab]) headingEl.textContent = TAB_META[nextTab].heading;
    if (subEl && TAB_META[nextTab]) subEl.textContent = TAB_META[nextTab].sub;

    updateActiveNav("cars");

    if (updateHash && window.history && window.history.replaceState) {
      const hashMap = {
        import: "#import",
        local: "#locally-used",
        showrooms: "#showrooms"
      };
      window.history.replaceState(null, "", hashMap[nextTab]);
    }

    if (scrollToSection) {
      const target = document.getElementById("cars");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  }

  window.switchPortalTab = switchPortalTab;

  function initPortalTabs() {
    const tabBtns = Array.from(document.querySelectorAll(".portal-toggle-btn"));
    tabBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        switchPortalTab(btn.dataset.tab, false, true);
      });
      btn.addEventListener("keydown", (e) => {
        let targetIdx = null;
        if (e.key === "ArrowRight") targetIdx = (idx + 1) % tabBtns.length;
        if (e.key === "ArrowLeft") targetIdx = (idx - 1 + tabBtns.length) % tabBtns.length;
        if (e.key === "Home") targetIdx = 0;
        if (e.key === "End") targetIdx = tabBtns.length - 1;
        if (targetIdx !== null) {
          e.preventDefault();
          tabBtns[targetIdx].focus();
          switchPortalTab(tabBtns[targetIdx].dataset.tab, false, true);
        }
      });
    });

    // Wire all nav / hero / footer triggers
    document.querySelectorAll("[data-switch-tab]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        switchPortalTab(trigger.getAttribute("data-switch-tab"), true, true);
      });
    });

    // Support direct URL hashes
    function syncFromHash() {
      const h = (window.location.hash || "").toLowerCase();
      if (h === "#import") switchPortalTab("import", true, false);
      else if (h === "#locally-used") switchPortalTab("local", true, false);
      else if (h === "#showrooms") switchPortalTab("showrooms", true, false);
    }
    window.addEventListener("hashchange", syncFromHash);
    if (["#import", "#locally-used", "#showrooms"].includes((window.location.hash || "").toLowerCase())) {
      syncFromHash();
    }
  }

  /* ========================================================================
     4. IMPORT WITH TYRELL AUTOMOTIVE — CATALOG & REQUEST FORM
     ======================================================================== */
  function initImportsSection() {
    const grid = document.getElementById("importsGrid");
    if (grid) {
      grid.innerHTML = IMPORTS.map((item) => {
        const subject = "Import Quote Request: " + item.make + " " + item.model;
        const msg =
          "Hello Tyrell Automotive, please share an itemized import quotation for a " +
          item.typicalYear + " " + item.make + " " + item.model +
          " (" + item.origin + ", " + item.priceGuide + ").";
        return (
          '<article class="import-card">' +
          '  <div class="import-media">' +
          '    <img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.make + " " + item.model) + '" loading="lazy" />' +
          '    <span class="car-badge-left">' + escapeHtml(item.origin) + "</span>" +
          '    <span class="car-badge-year">' + escapeHtml(item.badge) + "</span>" +
          "  </div>" +
          '  <div class="import-body">' +
          '    <div class="car-title-row">' +
          '      <h4 class="car-name">' + escapeHtml(item.make + " " + item.model) + "</h4>" +
          '      <span class="car-price-tag">' + escapeHtml(item.priceGuide) + "</span>" +
          "    </div>" +
          '    <div class="car-specs-grid">' +
          '      <span class="spec-cell" title="Typical Year">' + ICONS.plate + escapeHtml(item.typicalYear) + "</span>" +
          '      <span class="spec-cell" title="Engine">' + ICONS.engine + escapeHtml(item.engineCc.split(" / ")[0]) + "</span>" +
          '      <span class="spec-cell" title="Fuel">' + ICONS.fuel + escapeHtml(item.fuel.split(" / ")[0]) + "</span>" +
          '      <span class="spec-cell" title="Drivetrain">' + ICONS.drive + escapeHtml(item.drive) + "</span>" +
          '      <span class="spec-cell" title="Source Market">' + ICONS.globe + escapeHtml(item.origin.replace(" Import", "")) + "</span>" +
          '      <span class="spec-cell" title="Est. Lead Time">' + ICONS.clock + escapeHtml(item.leadTime) + "</span>" +
          "    </div>" +
          '    <p class="import-note">' + escapeHtml(item.note) + "</p>" +
          '    <div class="dual-action-row">' +
          '      <a href="' + buildWhatsAppUrl(msg) + '" target="_blank" rel="noopener noreferrer" class="quote-gold-btn">' +
                   ICONS.whatsapp + "<span>Request Import Quote</span>" +
          "      </a>" +
          '      <a href="' + buildMailtoUrl(subject, msg) + '" class="specs-btn" title="Email Tyrell Automotive">Email</a>' +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      }).join("");
    }

    const form = document.getElementById("importRequestForm");
    const emailBtn = document.getElementById("impEmailBtn");
    const confirmBox = document.getElementById("importConfirmBox");

    function gatherImport() {
      return {
        name: document.getElementById("impName").value.trim(),
        phone: document.getElementById("impPhone").value.trim(),
        email: document.getElementById("impEmail").value.trim(),
        vehicle: document.getElementById("impVehicle").value.trim(),
        year: document.getElementById("impYear").value.trim(),
        market: document.getElementById("impMarket").value,
        budget: document.getElementById("impBudget").value.trim(),
        finance: document.getElementById("impFinance").value,
        notes: document.getElementById("impNotes").value.trim()
      };
    }

    function formatImportMessage(d) {
      return (
        "Hello Tyrell Automotive — IMPORT VEHICLE REQUEST:\n" +
        "• Name: " + d.name + " (" + d.phone + ")\n" +
        (d.email ? "• Email: " + d.email + "\n" : "") +
        "• Desired Vehicle: " + d.vehicle + " (" + d.year + ")\n" +
        "• Source Market: " + d.market + "\n" +
        "• Target Budget: KES " + d.budget + "\n" +
        "• Payment Plan: " + d.finance + "\n" +
        (d.notes ? "• Notes: " + d.notes : "")
      );
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const d = gatherImport();
        const msg = formatImportMessage(d);
        if (confirmBox) {
          confirmBox.innerHTML =
            "<strong>Import request ready for " + escapeHtml(d.vehicle) + "!</strong>" +
            "Prepared for Tyrell Automotive (" + escapeHtml(CFG.phoneDisplay) + " / " + escapeHtml(CFG.email) + "). Complete sending in WhatsApp or email.";
          confirmBox.classList.remove("hidden");
        }
        showToast("Opening WhatsApp import desk for " + d.vehicle + "...");
        window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const d = gatherImport();
        if (!d.vehicle || !d.name) {
          showToast("Enter your name and desired vehicle first.");
          return;
        }
        const subj = "Import Request: " + d.vehicle + " (" + d.year + ")";
        window.location.href = buildMailtoUrl(subj, formatImportMessage(d));
      });
    }
  }

  /* ========================================================================
     5. LOCALLY USED CARS — FILTERS, COMPARE, SPECS & SELL MODAL
     ======================================================================== */
  const filterState = {
    search: "",
    bodyType: "ALL",
    make: "ALL",
    year: "ALL",
    budget: "ALL",
    fuel: "ALL",
    drive: "ALL",
    sort: "FEATURED"
  };

  const comparedIds = [];

  function updateCompareTray() {
    const tray = document.getElementById("compareTray");
    const label = document.getElementById("compareTrayText");
    if (!tray || !label) return;
    tray.classList.toggle("hidden", comparedIds.length === 0);
    label.textContent = "Compare (" + comparedIds.length + "/3)";
  }

  function toggleCompareCar(carId) {
    const idx = comparedIds.indexOf(carId);
    if (idx !== -1) {
      comparedIds.splice(idx, 1);
    } else {
      if (comparedIds.length >= 3) {
        showToast("Compare up to 3 vehicles at once.");
        return;
      }
      comparedIds.push(carId);
    }
    updateCompareTray();
    renderCars();
  }

  function openCompareModal() {
    const selectedCars = comparedIds.map((id) => CARS.find((c) => c.id === id)).filter(Boolean);
    if (!selectedCars.length) return;
    const names = selectedCars.map((c) => c.year + " " + c.make + " " + c.model).join(" vs ");

    openModal(
      '<div class="eyebrow">Side-by-Side Comparison</div>' +
      '<h3 style="font-size:1.25rem;font-weight:900;color:var(--navy-deep)">Comparing ' + selectedCars.length + " Locally Used Vehicles</h3>" +
      '<div style="overflow-x:auto">' +
      '  <table class="compare-table">' +
      "    <tr><th>Photo &amp; Unit</th>" +
             selectedCars.map((c) => '<td><img src="' + escapeHtml(c.image) + '" alt="' + escapeHtml(c.model) + '" style="width:100%;max-width:180px;aspect-ratio:16/10;object-fit:cover;border-radius:8px;margin-bottom:6px" /><strong>' + escapeHtml(c.year + " " + c.make + " " + c.model) + "</strong></td>").join("") +
      "    </tr>" +
      "    <tr><th>Guide Price</th>" + selectedCars.map((c) => '<td style="color:var(--gold-ink);font-weight:900">' + escapeHtml(c.priceGuide) + "</td>").join("") + "</tr>" +
      "    <tr><th>Showroom</th>" + selectedCars.map((c) => "<td>" + escapeHtml(c.showroomName) + "</td>").join("") + "</tr>" +
      "    <tr><th>Engine &amp; Fuel</th>" + selectedCars.map((c) => "<td>" + escapeHtml(c.engineCc + " • " + c.fuel) + "</td>").join("") + "</tr>" +
      "    <tr><th>Drivetrain</th>" + selectedCars.map((c) => "<td>" + escapeHtml(c.drive + " • " + c.transmission) + "</td>").join("") + "</tr>" +
      "    <tr><th>Mileage &amp; Reg</th>" + selectedCars.map((c) => "<td>" + escapeHtml(c.mileageKm.toLocaleString() + " km (" + c.plateSeries + ")") + "</td>").join("") + "</tr>" +
      "    <tr><th>Notes</th>" + selectedCars.map((c) => "<td>" + escapeHtml(c.inspectionNote) + "</td>").join("") + "</tr>" +
      "  </table>" +
      "</div>" +
      '<div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">' +
      '  <a href="' + buildWhatsAppUrl("Hello Tyrell Automotive, please share quotations comparing: " + names) + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="flex:1">' +
           ICONS.whatsapp + " Ask Quotation on WhatsApp" +
      "  </a>" +
      '  <a href="' + buildMailtoUrl("Vehicle Comparison Inquiry", "Hello Tyrell Automotive, please advise on: " + names) + '" class="btn btn-navy">Email Us</a>' +
      "</div>",
      true
    );
  }

  function filterCarsList() {
    const q = filterState.search.trim().toLowerCase();

    const result = CARS.filter((car) => {
      if (filterState.bodyType !== "ALL" && car.bodyType !== filterState.bodyType) return false;
      if (filterState.make !== "ALL" && car.make !== filterState.make) return false;
      if (filterState.year === "2017_PLUS" && car.year < 2017) return false;
      if (filterState.year === "2016" && car.year !== 2016) return false;
      if (filterState.year === "2015" && car.year !== 2015) return false;
      if (filterState.fuel !== "ALL" && car.fuel !== filterState.fuel) return false;
      if (filterState.drive === "4WD_AWD" && !["4WD", "AWD"].includes(car.drive)) return false;
      if (filterState.drive === "2WD_RWD" && !["2WD", "RWD"].includes(car.drive)) return false;

      if (filterState.budget === "UNDER_1_5M" && car.priceKes >= 1500000) return false;
      if (filterState.budget === "1_5M_2_5M" && (car.priceKes < 1500000 || car.priceKes > 2500000)) return false;
      if (filterState.budget === "2_5M_4M" && (car.priceKes <= 2500000 || car.priceKes > 4000000)) return false;
      if (filterState.budget === "ABOVE_4M" && car.priceKes <= 4000000) return false;

      if (q) {
        const hay = [
          car.make,
          car.model,
          car.year,
          car.bodyType,
          car.fuel,
          car.plateSeries,
          car.color,
          car.showroomName,
          car.highlights.join(" ")
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    if (filterState.sort === "PRICE_ASC") result.sort((a, b) => a.priceKes - b.priceKes);
    else if (filterState.sort === "PRICE_DESC") result.sort((a, b) => b.priceKes - a.priceKes);
    else if (filterState.sort === "YEAR_DESC") result.sort((a, b) => b.year - a.year);
    else if (filterState.sort === "MILEAGE_ASC") result.sort((a, b) => a.mileageKm - b.mileageKm);

    return result;
  }

  function renderCars() {
    const grid = document.getElementById("carsGrid");
    const countLabel = document.getElementById("carsCountStatus");
    if (!grid || !countLabel) return;

    const filtered = filterCarsList();
    countLabel.textContent = "Showing " + filtered.length + " of " + CARS.length + " Locally Used Cars";

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="empty-state">' +
        '<h3 style="margin-bottom:6px;color:var(--navy-deep)">No matching locally used cars found</h3>' +
        '<p style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:14px">Adjust your filters or ask Tyrell Automotive to import or source the exact unit for you.</p>' +
        '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">' +
        '<button type="button" class="btn btn-gold btn-sm" id="emptyResetBtn">Reset Filters</button>' +
        '<button type="button" class="btn btn-navy btn-sm" id="emptySwitchImportBtn">Request Import Instead</button>' +
        "</div>" +
        "</div>";
      const rb = document.getElementById("emptyResetBtn");
      const ib = document.getElementById("emptySwitchImportBtn");
      if (rb) rb.addEventListener("click", resetCarFilters);
      if (ib) ib.addEventListener("click", () => switchPortalTab("import", true, true));
      return;
    }

    grid.innerHTML = filtered
      .map((car) => {
        const isCompared = comparedIds.includes(car.id);
        const waMsg =
          "Hello Tyrell Automotive (Referral Inquiry), please share availability and your best quote for the " +
          car.year + " " + car.make + " " + car.model +
          " (" + car.plateSeries + ", Guide " + car.priceGuide + ") listed via " + car.showroomName + ".";

        return (
          '<article class="car-card" data-car-id="' + escapeHtml(car.id) + '">' +
          '  <div class="car-media" data-open-specs="' + escapeHtml(car.id) + '">' +
          '    <img src="' + escapeHtml(car.image) + '" alt="' + escapeHtml(car.year + " " + car.make + " " + car.model) + '" loading="lazy" />' +
          '    <span class="car-badge-left">' + escapeHtml(car.badge) + "</span>" +
          '    <span class="car-badge-year">' + escapeHtml(car.year) + "</span>" +
          '    <button type="button" class="compare-toggle-pill' + (isCompared ? " selected" : "") + '" data-compare-id="' + escapeHtml(car.id) + '">' +
                 (isCompared ? "✓ Comparing" : "⇄ Compare") +
          "    </button>" +
          "  </div>" +
          '  <div class="car-body">' +
          '    <div class="car-title-row">' +
          '      <h3 class="car-name">' + escapeHtml(car.make + " " + car.model) + "</h3>" +
          '      <span class="car-price-tag">' + escapeHtml(car.priceGuide) + "</span>" +
          "    </div>" +
          '    <div class="car-showroom-tag">' +
          '      <span>Showroom:</span>' +
          '      <button type="button" data-open-showroom="' + escapeHtml(car.showroomId) + '">' + escapeHtml(car.showroomName) + "</button>" +
          "    </div>" +
          '    <div class="car-specs-grid">' +
          '      <span class="spec-cell" title="Engine">' + ICONS.engine + escapeHtml(car.engineCc) + "</span>" +
          '      <span class="spec-cell" title="Fuel">' + ICONS.fuel + escapeHtml(car.fuel) + "</span>" +
          '      <span class="spec-cell" title="Transmission">' + ICONS.gear + (car.transmission === "Automatic" ? "Auto" : escapeHtml(car.transmission)) + "</span>" +
          '      <span class="spec-cell" title="Mileage">' + ICONS.road + fmtKm(car.mileageKm) + "</span>" +
          '      <span class="spec-cell" title="Drivetrain">' + ICONS.drive + escapeHtml(car.drive) + "</span>" +
          '      <span class="spec-cell" title="Kenyan Registration">' + ICONS.plate + escapeHtml(car.plateSeries.replace(" Series", "")) + "</span>" +
          "    </div>" +
          '    <div class="car-highlights">' +
                 car.highlights.slice(0, 3).map((h) => '<span class="hl-tag">' + escapeHtml(h) + "</span>").join("") +
          "    </div>" +
          '    <div class="car-card-actions">' +
          '      <button type="button" class="specs-btn" data-open-specs="' + escapeHtml(car.id) + '">Specs</button>' +
          '      <a href="' + buildWhatsAppUrl(waMsg) + '" target="_blank" rel="noopener noreferrer" class="quote-gold-btn">' +
                   ICONS.whatsapp + "<span>WhatsApp Quote</span>" +
          "      </a>" +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
  }

  function resetCarFilters() {
    filterState.search = "";
    filterState.bodyType = "ALL";
    filterState.make = "ALL";
    filterState.year = "ALL";
    filterState.budget = "ALL";
    filterState.fuel = "ALL";
    filterState.drive = "ALL";
    filterState.sort = "FEATURED";

    document.getElementById("filterSearch").value = "";
    document.getElementById("filterMake").value = "ALL";
    document.getElementById("filterYear").value = "ALL";
    document.getElementById("filterBudget").value = "ALL";
    document.getElementById("filterFuel").value = "ALL";
    document.getElementById("filterDrive").value = "ALL";
    document.getElementById("filterSort").value = "FEATURED";

    document.querySelectorAll("#bodyTypePills .chip-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.body === "ALL");
    });

    renderCars();
  }

  function openCarSpecsModal(carId) {
    const car = CARS.find((c) => c.id === carId);
    if (!car) return;

    openModal(
      '<img src="' + escapeHtml(car.image) + '" alt="' + escapeHtml(car.make + " " + car.model) + '" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px;margin-bottom:14px" />' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:10px">' +
      "  <div>" +
      '    <span style="font-size:0.72rem;font-weight:800;color:var(--gold-ink);text-transform:uppercase">' + escapeHtml(car.badge + " • " + car.plateSeries + " • " + car.showroomName) + "</span>" +
      '    <h3 style="font-size:1.32rem;font-weight:900;color:var(--navy-deep)">' + escapeHtml(car.year + " " + car.make + " " + car.model) + "</h3>" +
      "  </div>" +
      '  <div style="font-size:1.22rem;font-weight:900;color:var(--gold-ink)">' + escapeHtml(car.priceGuide) + "</div>" +
      "</div>" +
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:var(--bg-light);padding:12px;border-radius:10px;margin-bottom:12px;font-size:0.8rem;font-weight:700">' +
      "  <div>Engine: <strong>" + escapeHtml(car.engineCc) + "</strong></div>" +
      "  <div>Fuel: <strong>" + escapeHtml(car.fuel) + "</strong></div>" +
      "  <div>Gearbox: <strong>" + escapeHtml(car.transmission) + "</strong></div>" +
      "  <div>Mileage: <strong>" + escapeHtml(car.mileageKm.toLocaleString()) + " km</strong></div>" +
      "  <div>Drive: <strong>" + escapeHtml(car.drive) + "</strong></div>" +
      "  <div>Exterior: <strong>" + escapeHtml(car.color) + "</strong></div>" +
      "</div>" +
      '<div class="deposit-estimator">' +
      '  <div style="font-size:0.76rem;font-weight:800;color:var(--navy-deep);text-transform:uppercase">Cash / Hire-Purchase Deposit Estimator</div>' +
      '  <div class="estimator-grid">' +
      '    <label style="font-size:0.76rem;font-weight:700">Deposit (<span id="depPctVal">50</span>%)' +
      '      <input type="range" id="depSlider" min="30" max="70" step="5" value="50" style="width:100%;accent-color:var(--gold-dark);margin-top:4px" />' +
      "    </label>" +
      '    <label style="font-size:0.76rem;font-weight:700">Balance Period' +
      '      <select id="depMonths" class="compact-select" style="height:31px;margin-top:3px">' +
      '        <option value="12">12 Months</option>' +
      '        <option value="18" selected>18 Months</option>' +
      '        <option value="24">24 Months</option>' +
      '        <option value="36">36 Months</option>' +
      "      </select>" +
      "    </label>" +
      "  </div>" +
      '  <div class="estimator-result-bar">' +
      '    <span>Deposit: <strong id="depAmtOut" style="color:var(--navy-deep)"></strong></span>' +
      '    <span>Est. Monthly: <strong id="depMonthlyOut" style="color:var(--gold-ink)"></strong>/mo</span>' +
      "  </div>" +
      "</div>" +
      '<div style="background:#f0fdf4;border:1px solid #bbf7d0;padding:12px;border-radius:10px;margin-bottom:14px;font-size:0.82rem;color:#14532d">' +
      "  <strong>Tyrell Automotive Listing Note:</strong> " + escapeHtml(car.inspectionNote) +
      "</div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px">' +
        car.highlights.map((h) => '<span class="hl-tag">' + escapeHtml(h) + "</span>").join("") +
      "</div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '  <a id="modalWaQuoteLink" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="flex:1">' +
           ICONS.whatsapp + " Request Quote on WhatsApp" +
      "  </a>" +
      '  <a id="modalEmailQuoteLink" href="#" class="btn btn-navy">Email</a>' +
      '  <a href="tel:' + CFG.phoneRaw + '" class="btn btn-outline">Call ' + CFG.phoneDisplay + "</a>" +
      "</div>",
      false
    );

    const slider = document.getElementById("depSlider");
    const monthsSel = document.getElementById("depMonths");
    const pctVal = document.getElementById("depPctVal");
    const depOut = document.getElementById("depAmtOut");
    const monOut = document.getElementById("depMonthlyOut");
    const waLink = document.getElementById("modalWaQuoteLink");
    const emLink = document.getElementById("modalEmailQuoteLink");

    function recalcPlan() {
      const pct = parseInt(slider.value, 10);
      const months = parseInt(monthsSel.value, 10);
      const dep = Math.round((car.priceKes * pct) / 100);
      const principal = car.priceKes - dep;
      const estMonthly = Math.round((principal * 1.12) / months);
      pctVal.textContent = String(pct);
      depOut.textContent = fmtKes(dep);
      monOut.textContent = fmtKes(estMonthly);

      const qText =
        "Hello Tyrell Automotive (Referral Inquiry), please share cash & " + pct + "% deposit (" +
        fmtKes(dep) + " over " + months + " months) quotation for the " +
        car.year + " " + car.make + " " + car.model + " (" + car.plateSeries + ") listed via " + car.showroomName + ".";
      waLink.href = buildWhatsAppUrl(qText);
      emLink.href = buildMailtoUrl("Quote Request: " + car.year + " " + car.make + " " + car.model, qText);
    }

    slider.addEventListener("input", recalcPlan);
    monthsSel.addEventListener("change", recalcPlan);
    recalcPlan();
  }

  function openSellModal() {
    openModal(
      '<div class="eyebrow">Sell or Trade-In</div>' +
      '<h3 style="font-size:1.25rem;font-weight:900;color:var(--navy-deep);margin-bottom:6px">Sell Your Car With Tyrell Automotive</h3>' +
      '<p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:14px">Submit your vehicle details to receive a valuation, trade-in option, or consignment listing through Tyrell Automotive.</p>' +
      '<form id="sellCarModalForm" class="form-grid-2">' +
      '  <div class="form-field"><label for="smName">Your Name</label><input id="smName" class="compact-input" placeholder="e.g. John Kamau" required /></div>' +
      '  <div class="form-field"><label for="smPhone">Phone / WhatsApp</label><input id="smPhone" type="tel" class="compact-input" placeholder="e.g. 0712 345 678" required /></div>' +
      '  <div class="form-field"><label for="smModel">Make &amp; Model</label><input id="smModel" class="compact-input" placeholder="e.g. Mazda CX-5 / Prado" required /></div>' +
      '  <div class="form-field"><label for="smYear">Year &amp; Reg Series</label><input id="smYear" class="compact-input" placeholder="e.g. 2016 • KDG" required /></div>' +
      '  <div class="form-field"><label for="smPrice">Expected Price (KES)</label><input id="smPrice" class="compact-input" placeholder="e.g. 1,950,000" required /></div>' +
      '  <div class="form-field"><label for="smOption">Preferred Option</label>' +
      '    <select id="smOption" class="compact-select">' +
      '      <option value="Sell on Consignment">Sell on Consignment</option>' +
      '      <option value="Trade-In toward Import / Local Unit">Trade-In toward Import / Local Unit</option>' +
      '      <option value="Direct Buy-Off Valuation">Direct Buy-Off Valuation</option>' +
      "    </select>" +
      "  </div>" +
      '  <div class="form-field full"><label for="smNotes">Mileage &amp; Condition Notes</label><textarea id="smNotes" class="compact-textarea" placeholder="Mileage in km, service history, logbook status..."></textarea></div>' +
      '  <div class="form-field full form-submit-row">' +
      '    <button type="submit" class="btn btn-gold" style="flex:1">Send on WhatsApp (0113286668) →</button>' +
      '    <button type="button" class="btn btn-navy" id="smEmailBtn">Send via Email</button>' +
      "  </div>" +
      "</form>",
      false
    );

    const f = document.getElementById("sellCarModalForm");
    const eb = document.getElementById("smEmailBtn");
    function getPayload() {
      return {
        name: document.getElementById("smName").value.trim(),
        phone: document.getElementById("smPhone").value.trim(),
        model: document.getElementById("smModel").value.trim(),
        year: document.getElementById("smYear").value.trim(),
        price: document.getElementById("smPrice").value.trim(),
        opt: document.getElementById("smOption").value,
        notes: document.getElementById("smNotes").value.trim()
      };
    }
    function buildMsg(d) {
      return (
        "Hello Tyrell Automotive — SELL / TRADE-IN REQUEST:\n" +
        "• Owner: " + d.name + " (" + d.phone + ")\n" +
        "• Vehicle: " + d.model + " (" + d.year + ")\n" +
        "• Expected Price: KES " + d.price + "\n" +
        "• Option: " + d.opt + "\n" +
        (d.notes ? "• Notes: " + d.notes : "")
      );
    }
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = getPayload();
      showToast("Opening WhatsApp valuation request...");
      window.open(buildWhatsAppUrl(buildMsg(d)), "_blank", "noopener,noreferrer");
    });
    eb.addEventListener("click", () => {
      const d = getPayload();
      if (!d.name || !d.model) {
        showToast("Enter your name and vehicle model first.");
        return;
      }
      window.location.href = buildMailtoUrl("Sell / Trade-In: " + d.model, buildMsg(d));
    });
  }

  function initCarsSection() {
    const makes = Array.from(new Set(CARS.map((c) => c.make))).sort();
    const makeSelect = document.getElementById("filterMake");
    const heroMakeSelect = document.getElementById("heroMakeSelect");

    makes.forEach((m) => {
      const o1 = document.createElement("option");
      o1.value = m;
      o1.textContent = m;
      makeSelect.appendChild(o1);

      const o2 = document.createElement("option");
      o2.value = m;
      o2.textContent = m;
      heroMakeSelect.appendChild(o2);
    });

    // Quick stock finder switches to Locally Used Cars tab and applies filters
    document.getElementById("heroQuickSearchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const mk = heroMakeSelect.value;
      const bd = document.getElementById("heroBodySelect").value;
      const bg = document.getElementById("heroBudgetSelect").value;

      filterState.make = mk;
      filterState.bodyType = bd;
      filterState.budget = bg;

      makeSelect.value = mk;
      document.getElementById("filterBudget").value = bg;
      document.querySelectorAll("#bodyTypePills .chip-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.body === bd);
      });

      renderCars();
      switchPortalTab("local", true, true);
    });

    document.querySelectorAll("#bodyTypePills .chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterState.bodyType = btn.dataset.body;
        document.querySelectorAll("#bodyTypePills .chip-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderCars();
      });
    });

    const mobToggle = document.getElementById("mobileFilterToggleBtn");
    const controlsGrid = document.getElementById("filterControlsGrid");
    mobToggle.addEventListener("click", () => {
      const collapsed = controlsGrid.classList.toggle("mobile-collapsed");
      mobToggle.textContent = collapsed ? "More Filters +" : "Less Filters −";
    });

    document.getElementById("filterSearch").addEventListener("input", (e) => {
      filterState.search = e.target.value;
      renderCars();
    });
    makeSelect.addEventListener("change", (e) => {
      filterState.make = e.target.value;
      renderCars();
    });
    document.getElementById("filterYear").addEventListener("change", (e) => {
      filterState.year = e.target.value;
      renderCars();
    });
    document.getElementById("filterBudget").addEventListener("change", (e) => {
      filterState.budget = e.target.value;
      renderCars();
    });
    document.getElementById("filterFuel").addEventListener("change", (e) => {
      filterState.fuel = e.target.value;
      renderCars();
    });
    document.getElementById("filterDrive").addEventListener("change", (e) => {
      filterState.drive = e.target.value;
      renderCars();
    });
    document.getElementById("filterSort").addEventListener("change", (e) => {
      filterState.sort = e.target.value;
      renderCars();
    });
    document.getElementById("resetFiltersBtn").addEventListener("click", resetCarFilters);

    document.getElementById("carsGrid").addEventListener("click", (e) => {
      const srBtn = e.target.closest("[data-open-showroom]");
      if (srBtn) {
        e.stopPropagation();
        openShowroomModal(srBtn.getAttribute("data-open-showroom"));
        return;
      }
      const cmpBtn = e.target.closest("[data-compare-id]");
      if (cmpBtn) {
        e.stopPropagation();
        toggleCompareCar(cmpBtn.getAttribute("data-compare-id"));
        return;
      }
      const trigger = e.target.closest("[data-open-specs]");
      if (trigger) {
        openCarSpecsModal(trigger.getAttribute("data-open-specs"));
      }
    });

    document.getElementById("openCompareModalBtn").addEventListener("click", openCompareModal);
    document.getElementById("clearCompareBtn").addEventListener("click", () => {
      comparedIds.length = 0;
      updateCompareTray();
      renderCars();
    });

    const sellBtn = document.getElementById("openSellModalBtn");
    if (sellBtn) sellBtn.addEventListener("click", openSellModal);

    renderCars();
  }

  /* ========================================================================
     6. SHOWROOMS DIRECTORY, STOCK MODAL & COMMISSION REGISTRATION FORM
     ======================================================================== */
  const showroomState = {
    area: "ALL",
    search: ""
  };

  function getShowroomUnits(showroomId) {
    return CARS.filter((c) => c.showroomId === showroomId);
  }

  function renderShowrooms() {
    const grid = document.getElementById("showroomsGrid");
    if (!grid) return;

    const q = showroomState.search.trim().toLowerCase();
    const list = SHOWROOMS.filter((sr) => {
      if (showroomState.area !== "ALL" && sr.areaKey !== showroomState.area) return false;
      if (q) {
        const hay = [
          sr.name,
          sr.areaLabel,
          sr.road,
          sr.specialty,
          sr.listingType,
          sr.highlights.join(" ")
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-state">' +
        '<h3 style="margin-bottom:6px;color:var(--navy-deep)">No showrooms match that filter</h3>' +
        '<p style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:12px">Try another area or invite a dealership to register below.</p>' +
        '<button type="button" class="btn btn-gold btn-sm" id="resetShowroomsBtn">Show All Showrooms</button>' +
        "</div>";
      const rBtn = document.getElementById("resetShowroomsBtn");
      if (rBtn) {
        rBtn.addEventListener("click", () => {
          showroomState.area = "ALL";
          showroomState.search = "";
          document.getElementById("showroomSearch").value = "";
          document.querySelectorAll("#showroomAreaPills .chip-btn").forEach((b) => {
            b.classList.toggle("active", b.dataset.area === "ALL");
          });
          renderShowrooms();
        });
      }
      return;
    }

    grid.innerHTML = list
      .map((sr) => {
        const units = getShowroomUnits(sr.id);
        const waMsg =
          "Hello Tyrell Automotive, I would like to view vehicles listed at " +
          sr.name + " (" + sr.areaLabel + ") through your showroom referral network.";

        return (
          '<article class="showroom-card">' +
          '  <div class="showroom-media" data-view-showroom="' + escapeHtml(sr.id) + '">' +
          '    <img src="' + escapeHtml(sr.image) + '" alt="' + escapeHtml(sr.name + " — " + sr.areaLabel) + '" loading="lazy" />' +
          '    <span class="car-badge-left">' + escapeHtml(sr.areaLabel) + "</span>" +
          '    <span class="car-badge-year">' + escapeHtml(sr.commissionTag) + "</span>" +
          "  </div>" +
          '  <div class="showroom-body">' +
          '    <h3 class="showroom-name">' + escapeHtml(sr.name) + "</h3>" +
          '    <div class="showroom-loc">📍 ' + escapeHtml(sr.road) + " • " + escapeHtml(sr.specialty) + "</div>" +
          '    <p class="showroom-desc">' + escapeHtml(sr.description) + "</p>" +
          '    <div class="showroom-meta-strip">' +
          "      <span>" + units.length + " Sample Unit" + (units.length === 1 ? "" : "s") + "</span>" +
          "      <span>" + escapeHtml(sr.listingType) + "</span>" +
          "    </div>" +
          '    <div class="car-highlights">' +
                 sr.highlights.map((h) => '<span class="hl-tag">' + escapeHtml(h) + "</span>").join("") +
          "    </div>" +
          '    <div class="dual-action-row">' +
          '      <button type="button" class="quote-gold-btn" data-view-showroom="' + escapeHtml(sr.id) + '">' +
          "        View Showroom Stock →" +
          "      </button>" +
          '      <a href="' + buildWhatsAppUrl(waMsg) + '" target="_blank" rel="noopener noreferrer" class="specs-btn" title="Inquire via Tyrell Automotive">' +
          "        Inquire" +
          "      </a>" +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
  }

  function openShowroomModal(showroomId) {
    const sr = SHOWROOMS.find((s) => s.id === showroomId);
    if (!sr) return;
    const units = getShowroomUnits(sr.id);
    const generalWa =
      "Hello Tyrell Automotive, I want to book a viewing at " + sr.name + " (" + sr.road + ").";

    const unitsHtml = units.length
      ? '<div class="modal-stock-grid">' +
        units
          .map((car) => {
            const msg =
              "Hello Tyrell Automotive (Commission Referral), I want to inquire about the " +
              car.year + " " + car.make + " " + car.model + " (" + car.priceGuide + ") at " + sr.name + ".";
            return (
              '<div class="modal-stock-card">' +
              '  <img src="' + escapeHtml(car.image) + '" alt="' + escapeHtml(car.make + " " + car.model) + '" />' +
              '  <div class="modal-stock-body">' +
              '    <strong style="font-size:0.86rem;color:var(--navy-deep)">' + escapeHtml(car.year + " " + car.make + " " + car.model) + "</strong>" +
              '    <span style="font-size:0.8rem;font-weight:900;color:var(--gold-ink)">' + escapeHtml(car.priceGuide) + "</span>" +
              '    <span style="font-size:0.72rem;color:var(--text-secondary)">' + escapeHtml(car.engineCc + " • " + car.fuel + " • " + car.drive + " • " + fmtKm(car.mileageKm)) + "</span>" +
              '    <div style="display:flex;gap:6px;margin-top:auto;padding-top:6px">' +
              '      <a href="' + buildWhatsAppUrl(msg) + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm" style="flex:1">Inquire via Tyrell</a>' +
              '      <button type="button" class="btn btn-outline btn-sm" data-modal-car-specs="' + escapeHtml(car.id) + '">Specs</button>' +
              "    </div>" +
              "  </div>" +
              "</div>"
            );
          })
          .join("") +
        "</div>"
      : '<p style="font-size:0.84rem;color:var(--text-secondary);margin-top:10px">Contact Tyrell Automotive for this showroom’s latest arrivals.</p>';

    openModal(
      '<img src="' + escapeHtml(sr.image) + '" alt="' + escapeHtml(sr.name) + '" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;margin-bottom:14px" />' +
      '<div class="eyebrow">' + escapeHtml(sr.areaLabel + " • " + sr.commissionTag) + "</div>" +
      '<h3 style="font-size:1.35rem;font-weight:900;color:var(--navy-deep)">' + escapeHtml(sr.name) + "</h3>" +
      '<p style="font-size:0.82rem;color:var(--gold-ink);font-weight:700;margin:2px 0 8px">📍 ' + escapeHtml(sr.road + " • " + sr.specialty) + "</p>" +
      '<p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:12px">' + escapeHtml(sr.description) + "</p>" +
      '<div style="background:var(--gold-tint);border:1px solid var(--gold-border);padding:10px 12px;border-radius:9px;font-size:0.8rem;color:var(--navy-deep);margin-bottom:12px">' +
      "  <strong>How buying works:</strong> All inquiries through Tyrell Automotive carry referral tracking so viewing coordination, finance partner intros, and partner showroom commission are handled cleanly." +
      "</div>" +
      '<h4 style="font-size:0.98rem;font-weight:900;color:var(--navy-deep)">Available Sample Units (' + units.length + ")</h4>" +
      unitsHtml +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">' +
      '  <a href="' + buildWhatsAppUrl(generalWa) + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="flex:1">' +
           ICONS.whatsapp + " Book Viewing via Tyrell Automotive" +
      "  </a>" +
      '  <a href="' + buildMailtoUrl("Showroom Viewing: " + sr.name, generalWa) + '" class="btn btn-navy">Email</a>' +
      "</div>",
      true
    );

    // Allow jumping to individual car specs modal from inside showroom stock
    document.querySelectorAll("[data-modal-car-specs]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openCarSpecsModal(btn.getAttribute("data-modal-car-specs"));
      });
    });
  }

  function initShowroomsSection() {
    document.querySelectorAll("#showroomAreaPills .chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        showroomState.area = btn.dataset.area;
        document.querySelectorAll("#showroomAreaPills .chip-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderShowrooms();
      });
    });

    const searchInput = document.getElementById("showroomSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        showroomState.search = e.target.value;
        renderShowrooms();
      });
    }

    const grid = document.getElementById("showroomsGrid");
    if (grid) {
      grid.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-view-showroom]");
        if (trigger) {
          openShowroomModal(trigger.getAttribute("data-view-showroom"));
        }
      });
    }

    // Showroom Registration Form (Commission Onboarding)
    const form = document.getElementById("showroomRegForm");
    const emailBtn = document.getElementById("srEmailBtn");
    const confirmBox = document.getElementById("showroomConfirmBox");

    function gatherShowroom() {
      return {
        name: document.getElementById("srName").value.trim(),
        contact: document.getElementById("srContact").value.trim(),
        phone: document.getElementById("srPhone").value.trim(),
        email: document.getElementById("srEmail").value.trim(),
        area: document.getElementById("srArea").value,
        road: document.getElementById("srRoad").value.trim(),
        stockSize: document.getElementById("srStockSize").value,
        specialty: document.getElementById("srSpecialty").value,
        commission: document.getElementById("srCommission").value,
        social: document.getElementById("srSocial").value.trim(),
        notes: document.getElementById("srNotes").value.trim()
      };
    }

    function formatShowroomMsg(d) {
      return (
        "Hello Tyrell Automotive — SHOWROOM REGISTRATION REQUEST (Commission Partnership):\n" +
        "• Showroom Name: " + d.name + "\n" +
        "• Contact Person: " + d.contact + "\n" +
        "• Phone / WhatsApp: " + d.phone + "\n" +
        "• Email: " + d.email + "\n" +
        "• Area: " + d.area + " (" + d.road + ")\n" +
        "• Stock Size: " + d.stockSize + "\n" +
        "• Focus: " + d.specialty + "\n" +
        "• Commission Preference: " + d.commission + "\n" +
        (d.social ? "• Instagram / Web: " + d.social + "\n" : "") +
        (d.notes ? "• Notes: " + d.notes : "")
      );
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const d = gatherShowroom();
        const msg = formatShowroomMsg(d);
        if (confirmBox) {
          confirmBox.innerHTML =
            "<strong>Registration prepared for " + escapeHtml(d.name) + "!</strong>" +
            "Your showroom partnership inquiry has been formatted for Tyrell Automotive (" +
            escapeHtml(CFG.phoneDisplay) + " / " + escapeHtml(CFG.email) +
            "). Send it via WhatsApp or Email to finalize commission terms and onboarding.";
          confirmBox.classList.remove("hidden");
        }
        showToast("Opening WhatsApp showroom onboarding for " + d.name + "...");
        window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const d = gatherShowroom();
        if (!d.name || !d.contact || !d.phone) {
          showToast("Enter your showroom name, contact person, and phone first.");
          return;
        }
        const subj = "Showroom Registration Request: " + d.name + " (" + d.area + ")";
        window.location.href = buildMailtoUrl(subj, formatShowroomMsg(d));
      });
    }

    renderShowrooms();
  }

  /* ========================================================================
     7. CONTACTS, COPY & MODAL DISMISSAL
     ======================================================================== */
  function initContactsAndModals() {
    document.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.getAttribute("data-copy-text"));
      });
    });

    const contactForm = document.getElementById("directContactForm");
    const emailBtn = document.getElementById("sendViaEmailBtn");

    function gatherContactPayload() {
      return {
        name: document.getElementById("contactName").value.trim() || "Client",
        phone: document.getElementById("contactPhone").value.trim() || "",
        topic: document.getElementById("contactTopic").value,
        msg: document.getElementById("contactMessage").value.trim()
      };
    }

    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const d = gatherContactPayload();
        const text =
          "Hello Tyrell Automotive,\n" +
          "• Name: " + d.name + (d.phone ? " (" + d.phone + ")" : "") + "\n" +
          "• Inquiry: " + d.topic + "\n" +
          "• Message: " + d.msg;
        showToast("Connecting to Tyrell Automotive WhatsApp (" + CFG.phoneDisplay + ")...");
        window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const d = gatherContactPayload();
        const body =
          "Hello Tyrell Automotive,\n\nName: " + d.name +
          (d.phone ? "\nPhone: " + d.phone : "") +
          "\nTopic: " + d.topic +
          "\n\n" + (d.msg || "Please get in touch regarding my inquiry.");
        showToast("Opening email draft to " + CFG.email + "...");
        window.location.href = buildMailtoUrl("Tyrell Automotive Inquiry — " + d.topic, body);
      });
    }

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop || e.target.closest(".modal-close")) {
          backdrop.classList.add("hidden");
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((b) => b.classList.add("hidden"));
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initScrollFeatures();
    initHeroMiniSlideshow();
    initPortalTabs();
    initImportsSection();
    initCarsSection();
    initShowroomsSection();
    initContactsAndModals();
  });
})();
