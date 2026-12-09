document.addEventListener("DOMContentLoaded", () => {

  const slides = document.querySelectorAll(".slide");
  const next = document.getElementById("next");
  const prev = document.getElementById("prev");
  const dotsContainer = document.querySelector(".dots");

  let index = 0;

  function updateSlider() {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");

    const dots = document.querySelectorAll(".dot");

    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
  }

  /* CREATE DOTS */
  slides.forEach((_, i) => {
    const dot = document.createElement("div");

    dot.classList.add("dot");

    if (i === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
      index = i;
      updateSlider();
    });

    dotsContainer.appendChild(dot);
  });

  /* NEXT */
  function nextSlide() {
    index++;

    if (index >= slides.length) {
      index = 0;
    }

    updateSlider();
  }

  /* PREV */
  function prevSlide() {
    index--;

    if (index < 0) {
      index = slides.length - 1;
    }

    updateSlider();
  }

  /* BUTTONS */
  next.addEventListener("click", nextSlide);
  prev.addEventListener("click", prevSlide);


  let autoSlide = setInterval(nextSlide, 4700);

/* PAUSE ON HOVER */
const slider = document.querySelector(".slider");

slider.addEventListener("mouseenter", () => {
  clearInterval(autoSlide);
});

/* RESUME */
slider.addEventListener("mouseleave", () => {
  autoSlide = setInterval(nextSlide, 3000);
});

  /* PROJECT EXPAND ACCORDION */
  document.querySelectorAll(".project-link").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".project-card");
      const isOpen = card.classList.contains("open");

      document.querySelectorAll(".project-card").forEach(c => {
        c.classList.remove("open");
        c.querySelector(".project-link").textContent = "About this project";
      });

      if (!isOpen) {
        card.classList.add("open");
        btn.textContent = "Close";
        card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

});


/* NAVBAR SCROLL */
const navbar = document.querySelector(".navbar");

function updateNavbar() {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

/* ACTIVE NAV LINK
   Driven by IntersectionObserver rather than a scroll handler: reading
   offsetTop on every scroll event forced a synchronous layout each frame. */
const sections = Array.from(document.querySelectorAll("section[id], footer[id]"));
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));

const visibleSections = new Set();

function setActiveLink() {
  let current = "";

  // Pick the visible section that appears first in document order.
  for (const sec of sections) {
    if (visibleSections.has(sec.id)) {
      current = sec.id;
      break;
    }
  }

  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

const sectionObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      visibleSections.add(entry.target.id);
    } else {
      visibleSections.delete(entry.target.id);
    }
  }
  setActiveLink();
}, { rootMargin: "-25% 0px -70% 0px" });

sections.forEach(sec => sectionObserver.observe(sec));

/* SCROLL REVEAL
   Bidirectional: elements fade in on the way down and fade back out once they
   leave the viewport, so scrolling up replays the animation. Elements stay
   observed, which is still cheap since IntersectionObserver only fires on
   threshold crossings, not on every frame. */
const revealTargets = document.querySelectorAll(".reveal");

if (revealTargets.length) {
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle("in", entry.isIntersecting);
    }
  }, { rootMargin: "0px 0px -10% 0px" });

  revealTargets.forEach(el => revealObserver.observe(el));
}

/* HAMBURGER MENU */
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileNav.classList.toggle("open");
});

/* Close mobile nav on link click */
document.querySelectorAll(".mobile-nav-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    mobileNav.classList.remove("open");
  });
});

/* Close mobile nav on outside click */
document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target) && !mobileNav.contains(e.target)) {
    hamburger.classList.remove("open");
    mobileNav.classList.remove("open");
  }
});

/* DRIVER RACE MODE
   Auto-cycles between the real photo and the F1 driver photo on a timer,
   no hover/tap required, so it works the same on desktop and mobile. */
const driverFrame = document.getElementById("driverFrame");
const scanHint = document.getElementById("scanHint");

if (driverFrame) {
  setInterval(() => {
    const isScanning = driverFrame.classList.toggle("scanning");
    if (scanHint) {
      scanHint.textContent = isScanning ? "Race Mode" : "Civilian Mode";
    }

    // Sweep direction follows the transition: down into Race Mode,
    // back up into Civilian Mode.
    driverFrame.classList.remove("sweep-down", "sweep-up");
    void driverFrame.offsetWidth; // restart the CSS animation
    driverFrame.classList.add(isScanning ? "sweep-down" : "sweep-up");
  }, 4200);
}

/* F1 MASCOTS
   Two little cars drive back and forth along the bottom of the screen
   and occasionally pop up a speech bubble, independently of each other. */
const F1_LINES = [
  "HELLO! 👋",
  "VROOM VROOM!",
  "BOX BOX!",
  "P1 LOADING...",
  "ALWAYS LEARNING",
  "CHASE THE APEX",
  "DRIVER #20",
  "LIGHTS OUT!",
  "SEND IT 🏎️",
];

function initF1Speech(speechId, { minDelay, maxDelay, showFor }) {
  const el = document.getElementById(speechId);
  if (!el) return;

  function scheduleNext() {
    const delay = minDelay + Math.random() * (maxDelay - minDelay);
    setTimeout(() => {
      el.textContent = F1_LINES[Math.floor(Math.random() * F1_LINES.length)];
      el.classList.add("show");
      setTimeout(() => el.classList.remove("show"), showFor);
      scheduleNext();
    }, delay);
  }

  scheduleNext();
}

initF1Speech("f1Speech1", { minDelay: 4000, maxDelay: 9000, showFor: 2600 });
initF1Speech("f1Speech2", { minDelay: 6000, maxDelay: 11000, showFor: 2600 });
/* =========================================================
   KINETIC TEXT: split into words, reveal on view, rotate word
   ========================================================= */
(function () {
  const blocks = document.querySelectorAll("[data-kinetic]");
  if (!blocks.length) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  blocks.forEach(block => {
    let i = 0;

    function split(node) {
      Array.from(node.childNodes).forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = child.textContent.replace(/\s+/g, " ").split(/(\s)/);
          const frag = document.createDocumentFragment();
          parts.forEach(part => {
            if (part === "") return;
            if (part === " ") { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span");
            w.className = "kt-word";
            w.style.setProperty("--i", i++);
            w.textContent = part;
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          if (child.classList.contains("kt-rotate")) {
            /* use a fresh element so it starts hidden instead of fading out first */
            const rot = child.cloneNode(false);
            const inner = document.createElement("span");
            inner.className = "kt-rot-inner";
            inner.textContent = child.textContent.trim();
            rot.appendChild(inner);
            rot.classList.add("kt-word");
            rot.style.setProperty("--i", i++);
            child.replaceWith(rot);
          } else {
            split(child);
          }
        }
      });
    }

    split(block);

    if (reduce || !("IntersectionObserver" in window)) {
      block.classList.add("kt-in");
      return;
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          block.classList.add("kt-in");
          io.unobserve(block);
        }
      });
    }, { threshold: 0.35 });

    io.observe(block);
  });

  /* rotating keyword */
  document.querySelectorAll(".kt-rotate[data-words]").forEach(rot => {
    const words = rot.dataset.words.split("|");
    const inner = rot.querySelector(".kt-rot-inner");
    if (!inner || words.length < 2 || reduce) return;

    let n = 0;
    setInterval(() => {
      rot.classList.add("kt-out");
      setTimeout(() => {
        n = (n + 1) % words.length;
        inner.textContent = words[n];
        rot.classList.remove("kt-out");
        rot.classList.add("kt-enter");
        void inner.offsetWidth;
        rot.classList.remove("kt-enter");
      }, 380);
    }, 2600);
  });
})();

/* =========================================================
   COUNT-UP NUMBERS (profile stats)
   ========================================================= */
(function () {
  const nums = document.querySelectorAll("[data-count]");
  if (!nums.length) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function run(el) {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || "0", 10);
    const dur = 1400;
    const start = performance.now();

    function tick(now) {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(dec);
    }

    el.textContent = (0).toFixed(dec);
    requestAnimationFrame(tick);
  }

  if (reduce || !("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        run(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.6 });

  nums.forEach(n => io.observe(n));
})();

/* =========================================================
   ANIMATED TOPOGRAPHIC CONTOURS
   Drawn ONCE per layer (two noise slices); the motion comes
   from CSS transform/opacity, so there is no per-frame work.
   ========================================================= */
(function () {
  const wraps = document.querySelectorAll(".topo-bg");
  if (!wraps.length) return;

  /* --- 3D simplex noise (Gustavson) --- */
  const grad3 = [[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];
  const perm = new Uint8Array(512);
  (function seed() {
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    let s = 20; /* fixed seed so the map looks the same every visit */
    for (let i = 255; i > 0; i--) {
      s = (s * 16807) % 2147483647;
      const j = s % (i + 1);
      const t = p[i]; p[i] = p[j]; p[j] = t;
    }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  })();
  const F3 = 1 / 3, G3 = 1 / 6;
  function noise3(x, y, z) {
    const s = (x + y + z) * F3;
    const i = Math.floor(x + s), j = Math.floor(y + s), k = Math.floor(z + s);
    const t = (i + j + k) * G3;
    const x0 = x - (i - t), y0 = y - (j - t), z0 = z - (k - t);
    let i1, j1, k1, i2, j2, k2;
    if (x0 >= y0) {
      if (y0 >= z0) { i1=1; j1=0; k1=0; i2=1; j2=1; k2=0; }
      else if (x0 >= z0) { i1=1; j1=0; k1=0; i2=1; j2=0; k2=1; }
      else { i1=0; j1=0; k1=1; i2=1; j2=0; k2=1; }
    } else {
      if (y0 < z0) { i1=0; j1=0; k1=1; i2=0; j2=1; k2=1; }
      else if (x0 < z0) { i1=0; j1=1; k1=0; i2=0; j2=1; k2=1; }
      else { i1=0; j1=1; k1=0; i2=1; j2=1; k2=0; }
    }
    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;
    const x2 = x0 - i2 + 2*G3, y2 = y0 - j2 + 2*G3, z2 = z0 - k2 + 2*G3;
    const x3 = x0 - 1 + 0.5, y3 = y0 - 1 + 0.5, z3 = z0 - 1 + 0.5;
    const ii = i & 255, jj = j & 255, kk = k & 255;
    let n = 0, tt, g;
    tt = 0.6 - x0*x0 - y0*y0 - z0*z0;
    if (tt > 0) { g = grad3[perm[ii+perm[jj+perm[kk]]] % 12]; tt *= tt; n += tt*tt*(g[0]*x0+g[1]*y0+g[2]*z0); }
    tt = 0.6 - x1*x1 - y1*y1 - z1*z1;
    if (tt > 0) { g = grad3[perm[ii+i1+perm[jj+j1+perm[kk+k1]]] % 12]; tt *= tt; n += tt*tt*(g[0]*x1+g[1]*y1+g[2]*z1); }
    tt = 0.6 - x2*x2 - y2*y2 - z2*z2;
    if (tt > 0) { g = grad3[perm[ii+i2+perm[jj+j2+perm[kk+k2]]] % 12]; tt *= tt; n += tt*tt*(g[0]*x2+g[1]*y2+g[2]*z2); }
    tt = 0.6 - x3*x3 - y3*y3 - z3*z3;
    if (tt > 0) { g = grad3[perm[ii+1+perm[jj+1+perm[kk+1]]] % 12]; tt *= tt; n += tt*tt*(g[0]*x3+g[1]*y3+g[2]*z3); }
    return 32 * n; /* roughly -1..1 */
  }

  const CELL = 10;        /* grid spacing in CSS px */
  const SCALE = 0.0022;   /* noise zoom: lower = bigger hills */
  const LEVELS = 14;      /* number of contour lines */

  function drawContours(canvas, z) {
    const r = canvas.getBoundingClientRect();
    const W = Math.max(1, Math.round(r.width));
    const H = Math.max(1, Math.round(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const cols = Math.ceil(W / CELL) + 1, rows = Math.ceil(H / CELL) + 1;
    const f = new Float32Array(cols * rows);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * CELL * SCALE, py = y * CELL * SCALE;
        f[y * cols + x] = noise3(px, py, z) * 0.75 + noise3(px * 2.1, py * 2.1, z + 7) * 0.25;
      }
    }

    for (let l = 0; l < LEVELS; l++) {
      const th = -0.9 + (1.8 * (l + 0.5)) / LEVELS;
      const major = l % 4 === 0;
      ctx.beginPath();
      ctx.strokeStyle = major ? "rgba(0, 237, 255, 0.24)" : "rgba(0, 237, 255, 0.11)";
      ctx.lineWidth = major ? 1.3 : 1;

      for (let y = 0; y < rows - 1; y++) {
        for (let x = 0; x < cols - 1; x++) {
          const a = f[y * cols + x], b = f[y * cols + x + 1];
          const c = f[(y + 1) * cols + x + 1], d = f[(y + 1) * cols + x];
          const idx = (a > th ? 8 : 0) | (b > th ? 4 : 0) | (c > th ? 2 : 0) | (d > th ? 1 : 0);
          if (idx === 0 || idx === 15) continue;

          const x0 = x * CELL, y0 = y * CELL;
          const tx = x0 + CELL * (th - a) / (b - a), ty = y0;
          const rx = x0 + CELL, ry = y0 + CELL * (th - b) / (c - b);
          const bx = x0 + CELL * (th - d) / (c - d), by = y0 + CELL;
          const lx = x0, ly = y0 + CELL * (th - a) / (d - a);

          switch (idx) {
            case 1: case 14: ctx.moveTo(lx, ly); ctx.lineTo(bx, by); break;
            case 2: case 13: ctx.moveTo(bx, by); ctx.lineTo(rx, ry); break;
            case 3: case 12: ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); break;
            case 4: case 11: ctx.moveTo(tx, ty); ctx.lineTo(rx, ry); break;
            case 6: case 9:  ctx.moveTo(tx, ty); ctx.lineTo(bx, by); break;
            case 7: case 8:  ctx.moveTo(lx, ly); ctx.lineTo(tx, ty); break;
            case 5:  ctx.moveTo(lx, ly); ctx.lineTo(tx, ty); ctx.moveTo(bx, by); ctx.lineTo(rx, ry); break;
            case 10: ctx.moveTo(tx, ty); ctx.lineTo(rx, ry); ctx.moveTo(lx, ly); ctx.lineTo(bx, by); break;
          }
        }
      }
      ctx.stroke();
    }

    /* soft fade at the top and bottom, baked into the bitmap (not needed for the fixed full-page layer) */
    if (canvas.closest(".topo-fixed")) return;
    ctx.globalCompositeOperation = "destination-out";
    const fade = 200;
    let g = ctx.createLinearGradient(0, 0, 0, fade);
    g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, fade);
    g = ctx.createLinearGradient(0, H - fade, 0, H);
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,1)");
    ctx.fillStyle = g; ctx.fillRect(0, H - fade, W, fade);
    ctx.globalCompositeOperation = "source-over";
  }

  function render() {
    wraps.forEach(w => {
      const a = w.querySelector(".topo-a"), b = w.querySelector(".topo-b");
      if (a) drawContours(a, 0);
      if (b) drawContours(b, 0.6); /* a nearby slice, so the crossfade looks like the terrain shifting */
    });
  }

  /* draw when idle so it never blocks the first paint */
  (window.requestIdleCallback || (fn => setTimeout(fn, 200)))(render);

  let lastW = window.innerWidth, timer;
  window.addEventListener("resize", () => {
    if (window.innerWidth === lastW) return; /* ignore mobile address-bar height changes */
    lastW = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(render, 250);
  });
})();

/* =========================================================
   PROJECTS TIMELINE: progress line, folders, lightbox
   ========================================================= */
(function () {
  const timeline = document.querySelector(".timeline");
  if (!timeline) return;

  /* progress line follows scroll */
  let ticking = false;
  function updateLine() {
    const r = timeline.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
    timeline.style.setProperty("--tl-progress", (p * 100).toFixed(1) + "%");
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateLine); }
  }, { passive: true });
  updateLine();

  /* "About this project" toggles */
  timeline.querySelectorAll(".tl-more-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const more = btn.nextElementSibling;
      const open = more.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* folders */
  const folders = timeline.querySelectorAll(".folder");
  folders.forEach(f => {
    const photos = f.querySelector(".folder-photos");
    const n = photos.querySelectorAll("img").length;
    photos.style.setProperty("--mid", (n - 1) / 2);
  });

  function closeAll(except) {
    folders.forEach(f => { if (f !== except) f.classList.remove("is-open"); });
  }

  folders.forEach(folder => {
    folder.addEventListener("click", e => {
      const img = e.target.closest(".folder-photos img");
      if (img && folder.classList.contains("is-open")) {
        const imgs = Array.from(folder.querySelectorAll(".folder-photos img"));
        openLightbox(imgs, imgs.indexOf(img));
        return;
      }
      const willOpen = !folder.classList.contains("is-open");
      closeAll(folder);
      folder.classList.toggle("is-open", willOpen);
    });
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".folder") && !e.target.closest(".lightbox")) closeAll(null);
  });

  /* lightbox */
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  const lbImg = lb.querySelector("img");
  const lbCap = lb.querySelector(".lightbox-caption");
  let list = [], idx = 0;

  function show() {
    const src = list[idx];
    lbImg.src = src.src;
    lbImg.alt = src.alt;
    lbCap.textContent = list.length > 1 ? `${src.alt.replace(/ screenshot \d+$/, "")}  (${idx + 1} / ${list.length})` : src.alt.replace(/ screenshot \d+$/, "");
  }

  function openLightbox(imgs, i) {
    list = imgs; idx = Math.max(0, i);
    lb.classList.toggle("single", list.length < 2);
    show();
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  }

  lb.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lb.querySelector(".lightbox-prev").addEventListener("click", e => { e.stopPropagation(); idx = (idx - 1 + list.length) % list.length; show(); });
  lb.querySelector(".lightbox-next").addEventListener("click", e => { e.stopPropagation(); idx = (idx + 1) % list.length; show(); });
  lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeLightbox(); closeAll(null); }
    if (!lb.classList.contains("open")) return;
    if (e.key === "ArrowRight") { idx = (idx + 1) % list.length; show(); }
    if (e.key === "ArrowLeft")  { idx = (idx - 1 + list.length) % list.length; show(); }
  });
})();
