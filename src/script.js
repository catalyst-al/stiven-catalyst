(() => {
  const root = document.documentElement;

  const readTheme = () => {
    try { return localStorage.getItem("sc-theme"); } catch { return null; }
  };
  const saveTheme = (theme) => {
    try { localStorage.setItem("sc-theme", theme); } catch { /* storage unavailable */ }
  };

  // The inline script in <head> sets the theme before first paint; this is a fallback.
  root.dataset.theme = root.dataset.theme || readTheme() || "dark";

  const themeButton = document.querySelector("[data-theme-toggle]");
  const setThemeLabel = () => {
    if (!themeButton) return;
    const isDark = root.dataset.theme === "dark";
    themeButton.setAttribute("aria-label", isDark ? themeButton.dataset.lightLabel : themeButton.dataset.darkLabel);
  };
  setThemeLabel();

  themeButton?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    saveTheme(root.dataset.theme);
    setThemeLabel();
  });

  // The motion of the whole site: "Pause the motion" at the foot of every page and beside the planets on the homepage.
  // Paused, <html data-motion="paused"> stops every endless animation (65-motion.css) and the planets' drawing
  // (js/cosmos.js). The choice is kept in this browser ("sc-motion": "paused" or "on") and applied by the inline script
  // in the head before the first paint; without a choice, reduced motion asked of the system starts paused. Another tab
  // that changes it, or a change of the system setting while no choice was made, is followed here.
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  // A reader who asks the system for reduced motion gets every scroll of the site at once: the tools bring a result
  // into view with scrollIntoView({ behavior: "smooth" }) (63 calls), and Chrome glides them all the same (audit PM-16,
  // tests/browser/motion.spec.mjs). Here "smooth" becomes "auto" while reduced motion is asked for.
  const calmScroll = (proto, name) => {
    const original = proto?.[name];
    if (typeof original !== "function") return;
    proto[name] = function (...args) {
      if (reduceMotion?.matches && args[0] && typeof args[0] === "object" && args[0].behavior === "smooth") args[0] = { ...args[0], behavior: "auto" };
      return original.apply(this, args);
    };
  };
  calmScroll(window.Element?.prototype, "scrollIntoView");
  for (const name of ["scrollTo", "scroll", "scrollBy"]) { calmScroll(window.Element?.prototype, name); calmScroll(window, name); }
  const readMotion = () => {
    try { return localStorage.getItem("sc-motion"); } catch { return null; }
  };
  // The switches say "Pause" or "Play" by themselves, from the attribute (65-motion.css).
  const motionToggles = document.querySelectorAll("[data-motion-toggle]");
  // The signature of the homepage headline (css/02-homepage.css) is drawn once: "mark-intro", set by the inline script
  // of the head on a fresh arrival, goes when the ring is drawn or its drawing is given up, when the motion is paused
  // (the mark is then whole at once, and playing the motion again does not draw it again), when reduced motion is
  // asked of the system, and when the page comes back from the browser's memory.
  const endSignature = () => root.classList.remove("mark-intro");
  if (root.classList.contains("mark-intro")) {
    const drawn = (event) => { if (event.animationName === "mark-ring") endSignature(); };
    const stop = document.querySelector(".hero-stop");
    stop?.addEventListener("animationend", drawn);
    stop?.addEventListener("animationcancel", drawn);
    window.addEventListener("pageshow", (event) => { if (event.persisted) endSignature(); });
    if (!stop || reduceMotion?.matches) endSignature();
  }
  const setMotion = (paused) => {
    if (paused) { root.dataset.motion = "paused"; endSignature(); }
    else delete root.dataset.motion;
  };
  const choiceOrSystem = () => {
    const choice = readMotion();
    return choice === "paused" || (choice !== "on" && Boolean(reduceMotion?.matches));
  };
  setMotion(choiceOrSystem());
  for (const toggle of motionToggles) {
    toggle.addEventListener("click", () => {
      const paused = root.dataset.motion !== "paused";
      setMotion(paused);
      try { localStorage.setItem("sc-motion", paused ? "paused" : "on"); } catch { /* storage unavailable: this page only */ }
    });
  }
  window.addEventListener("storage", (event) => { if (event.key === "sc-motion") setMotion(choiceOrSystem()); });
  reduceMotion?.addEventListener?.("change", () => setMotion(choiceOrSystem()));

  const menuButton = document.querySelector("[data-menu-toggle]");
  const panel = document.querySelector("[data-mobile-panel]");

  const setMenu = (open) => {
    if (panel) panel.dataset.open = String(open);
    menuButton?.setAttribute("aria-expanded", String(open));
    menuButton?.setAttribute("aria-label", open ? menuButton.dataset.closeLabel : menuButton.getAttribute("data-menu-label"));
  };

  menuButton?.addEventListener("click", () => {
    setMenu(panel?.dataset.open !== "true");
  });

  panel?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel?.dataset.open === "true") {
      setMenu(false);
      menuButton?.focus();
    }
  });

  // A tap on the dimmed page closes the open menu and does nothing else; the header's buttons keep working. The menu
  // closes as the finger goes down (before the focus moves), and the click that follows is swallowed.
  let closedAt = 0;
  document.addEventListener("pointerdown", (event) => {
    if (panel?.dataset.open !== "true" || event.target.closest?.(".site-header")) return;
    closedAt = event.timeStamp;
    setMenu(false);
  }, true);
  document.addEventListener("click", (event) => {
    if (!closedAt || event.timeStamp - closedAt > 1000) return;
    closedAt = 0;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  // Focus that leaves the open menu (Tab past its last link, Shift+Tab before the button) closes it, so nothing the
  // keyboard reaches is hidden behind the panel.
  document.addEventListener("focusin", (event) => {
    if (panel?.dataset.open !== "true" || panel.contains(event.target) || menuButton?.contains(event.target)) return;
    setMenu(false);
  });

  // Writing and Publications pulse in the menu when something came out there since the reader last opened them. Each
  // of the two carries a stamp of what its part of the site holds (data-stamp, made when the site is built); the
  // browser keeps the stamp it last saw (nothing leaves it). A first visit only notes the stamps; opening the part
  // notes its new stamp, and the pulse stops.
  const nav = document.querySelector(".main-nav");
  // The little menus under the places open by hover or keyboard focus (styles.css). Escape puts away the ones that
  // are open, until the pointer or the focus leaves their place. On a screen without hover (a tablet), the first
  // tap on a place opens what is under it, where the place itself is the first line; a tap elsewhere closes it.
  const places = nav ? [...nav.querySelectorAll(".nav-item")] : [];
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    places.forEach((item) => {
      // The focus inside a menu that closes goes up to its place, so it is never left on a line that is hidden.
      if (item.querySelector(".nav-menu")?.contains(document.activeElement)) item.querySelector(":scope > a").focus();
      if (item.matches(":hover, :focus-within, .is-open")) item.classList.add("is-dismissed");
      item.classList.remove("is-open");
    });
  });
  places.forEach((item) => {
    item.addEventListener("pointerleave", () => item.classList.remove("is-dismissed"));
    // The place is marked for as long as the focus is inside it, and only un-marked when the focus goes somewhere
    // else: its menu stays there while the focus passes from one line to the next (#472, see styles).
    item.addEventListener("focusin", () => item.classList.add("is-within"));
    item.addEventListener("focusout", (event) => {
      if (item.contains(event.relatedTarget)) return;
      item.classList.remove("is-dismissed", "is-within");
    });
  });
  nav?.addEventListener("click", (event) => {
    const place = event.target.closest?.(".nav-item > a");
    if (!place || !matchMedia("(hover: none)").matches || place.parentElement.classList.contains("is-open")) return;
    event.preventDefault();
    places.forEach((item) => item.classList.toggle("is-open", item === place.parentElement));
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest?.(".nav-item")) places.forEach((item) => item.classList.remove("is-open"));
  });
  const fresh = new Set();
  nav?.querySelectorAll("[data-news]").forEach((link) => {
    const key = `sc-seen-${link.dataset.news}`;
    let seen = null;
    try { seen = localStorage.getItem(key); } catch { return; }
    if (seen === null || link.getAttribute("aria-current") === "page") {
      try { localStorage.setItem(key, link.dataset.stamp); } catch { /* storage unavailable */ }
    } else if (seen !== link.dataset.stamp) fresh.add(link.dataset.news);
  });
  document.querySelectorAll("a[data-news]").forEach((link) => {
    if (!fresh.has(link.dataset.news)) return;
    link.classList.add("has-news");
    // Writing and Publications sit in the little menu under Library: the place above them calls as well.
    link.closest(".nav-item")?.querySelector(":scope > a")?.classList.add("has-news");
    const note = document.createElement("span");
    note.className = "visually-hidden";
    note.textContent = ` (${nav.dataset.newLabel || "New"})`;
    link.append(note);
  });
  if (fresh.size) menuButton?.classList.add("has-news");

  // The light on a card or a row follows the pointer (styles.css: --mx, --my); a magazine cover or a book also turns towards it
  // (--px, --py: where the pointer is on the cover, from 0 to 1).
  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const card = event.target.closest?.(".article-card, .note-card, .project-card, .mini-card, .tool-card, .book-feature, .contact-card, .feature-card, .meta-strip > div, .series-panel, .challenge-essays li a, .family-more-list a, .tool-essays-list li a, .essay-tools li a, a.essay-series-next, .issue-more-card, .search-results a, .podcast-app, .podcast-episode, .treatise-layer, .weekly-card, .weekly-chart, .book-object, .downloads-row, .role-borrowed a, .role-reading a, .role-next-card, .pillar, .about-timeline li, a.list-row");
    if (!card) return;
    const box = (card.querySelector(".weekly-card-cover") || card).getBoundingClientRect();
    card.style.setProperty("--mx", `${Math.round(event.clientX - box.left)}px`);
    card.style.setProperty("--my", `${Math.round(event.clientY - box.top)}px`);
    if (card.classList.contains("weekly-card") || card.classList.contains("book-object")) {
      card.style.setProperty("--px", Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1).toFixed(2));
      card.style.setProperty("--py", Math.min(Math.max((event.clientY - box.top) / box.height, 0), 1).toFixed(2));
    }
  }, { passive: true });

  // What moves for ever (the planets' chips and shelf, the drawing behind a tool, the family cards, a floating cover,
  // the breathing portrait) pauses while it is out of view, and goes on a little before it comes back (styles.css,
  // .is-offscreen), so a page costs nothing while the reader is elsewhere on it.
  if ("IntersectionObserver" in window) {
    const still = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
    }, { rootMargin: "25% 0px" });
    document.querySelectorAll("[data-cosmos], [data-family-sky], .family-index, .family-visual, .family-more, .book-feature, .book-hero, .book-shelf, .podcast-cover, .about-brand-poster, .about-portrait, .start-intro, .lost-orbit, .role-rings, .family-badge-row").forEach((node) => still.observe(node));
  }

  // About: the figures (10+, ~250, …) count up once when they come into view, keeping their own way of writing the
  // number; screen readers get the figure itself. With reduced motion they are simply shown.
  const figures = [...document.querySelectorAll(".about-stats dd")];
  if (figures.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const countUp = (el) => {
      const text = el.textContent;
      const match = text.match(/\d+/);
      if (!match) return;
      const target = Number(match[0]);
      el.setAttribute("aria-label", text);
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / 1200);
        el.textContent = text.replace(match[0], String(Math.round(target * (1 - (1 - t) ** 3))));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const watch = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        watch.unobserve(entry.target);
        countUp(entry.target);
      }
    }, { threshold: 0.6 });
    figures.forEach((figure) => watch.observe(figure));
  }

  // The month buttons of the lists (Insights, Reflections, Field Notes, Publications, the magazines): the blue of the
  // chosen month is one pill that slides to the month chosen next. filter.js and weekly.js only set aria-pressed.
  document.querySelectorAll(".weekly-months").forEach((group) => {
    const pill = document.createElement("span");
    pill.className = "month-pill";
    pill.setAttribute("aria-hidden", "true");
    group.prepend(pill);
    const place = () => {
      const button = group.querySelector('button[aria-pressed="true"]');
      pill.hidden = !button?.offsetWidth;
      if (pill.hidden) return;
      pill.style.width = `${button.offsetWidth}px`;
      pill.style.height = `${button.offsetHeight}px`;
      pill.style.transform = `translate(${button.offsetLeft}px, ${button.offsetTop}px)`;
    };
    place();
    group.classList.add("has-pill");
    requestAnimationFrame(() => group.classList.add("is-ready"));
    new MutationObserver(place).observe(group, { subtree: true, attributeFilter: ["aria-pressed"] });
    if ("ResizeObserver" in window) new ResizeObserver(place).observe(group);
  });

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  // A box that scrolls sideways (a wide table, a chart on a phone, a sheet of the Print Pack) and holds nothing a key
  // can reach gets a place in the tab order, so the arrow keys scroll it for someone without a mouse or a touch
  // screen; it gives the place back once it no longer scrolls. Charts and tables are drawn after the page loads, so
  // the boxes are looked for again when the page changes.
  const SCROLL_BOXES = ".ck-scroll, .dl-table-wrap, .pk-sheet";
  const REACHABLE = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex='-1'])";
  const reachBoxes = () => {
    document.querySelectorAll(SCROLL_BOXES).forEach((box) => {
      const needs = box.scrollWidth > box.clientWidth + 1 && ![...box.querySelectorAll(REACHABLE)].some((node) => node !== box);
      if (needs && !box.hasAttribute("tabindex")) {
        box.tabIndex = 0;
        box.dataset.scrollReach = "";
        const name = (box.querySelector("caption") || box.closest("figure")?.querySelector("figcaption") || box.querySelector("svg title"))?.textContent.trim().replace(/\s+/g, " ")
          || box.querySelector("svg[aria-label]")?.getAttribute("aria-label");
        if (name && !box.hasAttribute("role")) { box.setAttribute("role", "group"); box.setAttribute("aria-label", name.slice(0, 150)); box.dataset.scrollReach = "named"; }
      } else if (!needs && "scrollReach" in box.dataset) {
        if (box.dataset.scrollReach === "named") { box.removeAttribute("role"); box.removeAttribute("aria-label"); }
        box.removeAttribute("tabindex");
        delete box.dataset.scrollReach;
      }
    });
  };
  if (document.querySelector("main") && "MutationObserver" in window) {
    let queued = false;
    const later = () => {
      if (queued) return;
      queued = true;
      (window.requestAnimationFrame || window.setTimeout)(() => { queued = false; reachBoxes(); });
    };
    later();
    new MutationObserver(later).observe(document.querySelector("main"), { childList: true, subtree: true });
    window.addEventListener("resize", later, { passive: true });
  }

  // The wheel scrolls the page the browser's own way, on the compositor, whatever the page is drawing (audit PM-6: the
  // page used to cancel the wheel and move itself frame by frame, which took a third of a second a notch, and a second
  // on a busy homepage). Links to a place on the page still glide (html { scroll-behavior: smooth }), and the cards and
  // rows that rise on scroll follow the scroll as before.
})();
