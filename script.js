// ============================================
// KUMOD ❤️ PUJA - Wedding Invitation Scripts
// Traditional Mithila + Madhubani Theme
// v2.0 — Enhanced: Curtain, Scratch, Sound,
//         Parallax, Ripple, Sparkle, Typewriter
// ============================================

'use strict';

// ---- Wedding Data ----
const WEDDING_DATA = {
  targetDate: new Date("2026-06-21T21:00:00+05:30"),
  mapsUrl: "https://www.google.com/maps/dir//Saubhaagya+Utsav+Hall,+North+of+Damrichack+Village+Sarvanand+Singh+colony+Patna-gaya,+NH-83,+four+lane,+Masaurhi,+Bihar+804452",
  upiIntent: "upi://pay?pa=9135086955@upi&pn=Kumod%20Kumar&tn=Digital%20Shagun%20-%20Kumod%20%E2%9D%A4%EF%B8%8F%20Puja%20Wedding",
  phone: "+919135086955",
  whatsappMsg: encodeURIComponent("मैं विवाह समारोह में शामिल होने आ रहा हूँ।"),
  shareTitle: "कुमोद ❤️ पुजा – विवाह निमंत्रण",
  shareText: "आप सपरिवार सादर आमंत्रित हैं। कुमोद ❤️ पुजा का शुभ विवाह 21 जून 2026।",
  shareUrl: window.location.href,
};

// ============================================
// WELCOME SCREEN — CURTAIN SPLIT
// ============================================
const welcomeScreen = document.getElementById("welcome-screen");
const mainContent   = document.getElementById("main-content");
const openBtn       = document.getElementById("open-btn");

openBtn.addEventListener("click", openInvitation);

function openInvitation() {
  openBtn.textContent = "🙏 स्वागत है...";
  openBtn.disabled    = true;

  // Play shehnai sound
  playShehnai();

  // Add sparkle particles on open button click
  addSparkleParticles(openBtn, 12);

  // Step 1: trigger curtain split
  welcomeScreen.classList.add("curtain-open");

  // Step 2: after curtains open, hide welcome & show content
  setTimeout(() => {
    welcomeScreen.classList.add("hidden");
    mainContent.classList.add("visible");
    document.body.style.overflow = "auto";
    startPetals();
    initScrollReveal();
    initParallax();
    startTypewriter();
  }, 950);
}

// ============================================
// SHEHNAI SOUND (Web Audio API — no file needed)
// ============================================
function playShehnai() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();

    // Shehnai-inspired: layered sawtooth + triangle tones
    const notes = [
      { freq: 523.25, type: 'sawtooth', start: 0,    dur: 0.5  },
      { freq: 659.25, type: 'triangle', start: 0.15, dur: 0.5  },
      { freq: 783.99, type: 'sawtooth', start: 0.3,  dur: 0.6  },
      { freq: 880.00, type: 'triangle', start: 0.5,  dur: 0.8  },
      { freq: 1046.5, type: 'sawtooth', start: 0.8,  dur: 0.6  },
    ];

    notes.forEach(({ freq, type, start, dur }) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type      = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, ctx.currentTime + start);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + start + 0.04);
      gain.gain.linearRampToValueAtTime(0,    ctx.currentTime + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime  + start + dur + 0.05);
    });
  } catch(e) {
    // Silently fail if Web Audio not supported
  }
}

// ============================================
// FLOATING PETALS
// ============================================
const petalColors = [
  "#FF6B6B","#FF8E8E","#FFB3B3",
  "#D4AF37","#FFD700","#E8CC6A",
  "#FF9E9E","#FFC0CB","#FFD1DC"
];

function startPetals() {
  const container = document.querySelector(".petals-container");
  const count     = window.innerWidth < 600 ? 8 : 16;

  for (let i = 0; i < count; i++) {
    setTimeout(() => createPetal(container), i * 700);
  }
  setInterval(() => createPetal(container), 3000);
}

function createPetal(container) {
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.style.left             = Math.random() * 100 + "vw";
  petal.style.width            = (8 + Math.random() * 12) + "px";
  petal.style.height           = (8 + Math.random() * 12) + "px";
  petal.style.background       = petalColors[Math.floor(Math.random() * petalColors.length)];
  petal.style.borderRadius     = Math.random() > 0.5 ? "50% 0 50% 0" : "50%";
  petal.style.animationDuration = (6 + Math.random() * 8) + "s";
  petal.style.animationDelay   = (Math.random() * 2) + "s";
  petal.style.opacity          = 0.45 + Math.random() * 0.45;
  container.appendChild(petal);
  setTimeout(() => petal.remove(), 17000);
}

// ============================================
// COUNTDOWN TIMER
// ============================================
let prevValues = { days: -1, hours: -1, minutes: -1, seconds: -1 };

function updateCountdown() {
  const diff = WEDDING_DATA.targetDate - new Date();

  if (diff <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = "00";
      const sel = document.getElementById("s-" + id);
      if (sel) sel.textContent = "00";
    });
    return;
  }

  const days    = Math.floor(diff / 864e5);
  const hours   = Math.floor((diff % 864e5) / 36e5);
  const minutes = Math.floor((diff % 36e5)  / 6e4);
  const seconds = Math.floor((diff % 6e4)   / 1e3);

  const values = { days, hours, minutes, seconds };

  Object.entries(values).forEach(([key, val]) => {
    setCounter(key, val);
  });
}

function setCounter(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  const padded = String(value).padStart(2, "0");
  const baseKey = id.startsWith("s-") ? id.slice(2) : id;
  if (prevValues[baseKey] !== value) {
    el.classList.add("flip");
    setTimeout(() => el.classList.remove("flip"), 320);
    if (!id.startsWith("s-")) prevValues[baseKey] = value;
  }
  el.textContent = padded;
}

// ============================================
// SCROLL REVEAL (IntersectionObserver)
// ============================================
function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-scale"
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        // Fire shimmer on section titles
        const title = entry.target.querySelector(".js-shimmer");
        if (title) {
          setTimeout(() => {
            title.classList.add("shimmer-triggered");
          }, 200);
        }

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

  revealEls.forEach(el => observer.observe(el));

  // Also observe stand-alone shimmer titles
  const shimmerTitles = document.querySelectorAll(".js-shimmer");
  const shimmerObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("shimmer-triggered"), 300);
        shimmerObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  shimmerTitles.forEach(el => shimmerObs.observe(el));
}

// ============================================
// PARALLAX (hero bg + floating decor + sections)
// ============================================
function initParallax() {
  // Skip on mobile — saves a continuous scroll listener + RAF loop
  if (window.innerWidth < 768 || isMobileDevice) return;

  const parallaxEls = document.querySelectorAll("[data-parallax-speed]");
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        parallaxEls.forEach(el => {
          const speed = parseFloat(el.dataset.parallaxSpeed) || 0.1;
          // translate3d forces GPU compositing layer
          el.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
}

// ============================================
// SCRATCH CARD
// ============================================
function initScratchCard() {
  const wrapper = document.getElementById("scratch-wrapper");
  const canvas  = document.getElementById("scratch-canvas");
  const hint    = document.getElementById("scratch-hint");
  const label   = document.getElementById("scratch-label");
  if (!canvas || !wrapper) return;

  const ctx    = canvas.getContext("2d");
  const reveal = document.getElementById("scratch-reveal");

  let isScratching    = false;
  let hasStarted      = false;
  let scratchedPixels = 0;
  let totalPixels     = 0;
  let revealed        = false;

  function resize() {
    const rect = reveal.getBoundingClientRect();
    canvas.width  = rect.width;
    canvas.height = rect.height;
    drawScratchOverlay();
    totalPixels = canvas.width * canvas.height;
  }

  function drawScratchOverlay() {
    const w = canvas.width;
    const h = canvas.height;

    // Gold gradient background
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0,   "#D4AF37");
    grad.addColorStop(0.3, "#E8CC6A");
    grad.addColorStop(0.6, "#B8960E");
    grad.addColorStop(1,   "#D4AF37");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Madhubani mandala-like pattern overlay
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = "#7B1113";
    ctx.lineWidth   = 1.5;

    // Concentric circles
    const cx = w / 2, cy = h / 2;
    for (let r = 20; r < Math.max(w, h); r += 30) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Radial lines
    for (let a = 0; a < 360; a += 15) {
      const rad = (a * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(rad) * Math.max(w, h), cy + Math.sin(rad) * Math.max(w, h));
      ctx.stroke();
    }
    ctx.restore();

    // Decorative text
    ctx.save();
    ctx.globalAlpha = 0.7;
    ctx.fillStyle   = "#7B1113";
    ctx.font        = "bold 16px 'Noto Serif Devanagari', serif";
    ctx.textAlign   = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦ खरोंच करें ✦", w / 2, h / 2 - 10);
    ctx.font = "13px 'Noto Serif Devanagari', serif";
    ctx.fillText("शुभ मुहूर्त जानने के लिए", w / 2, h / 2 + 14);
    ctx.restore();
  }

  function scratch(x, y) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    // Check progress every 15px movement
    if (!revealed) checkRevealProgress();
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    if (e.touches) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function checkRevealProgress() {
    // Sample every 30px for performance
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    for (let i = 3; i < imageData.length; i += 120) {
      if (imageData[i] < 128) transparent++;
    }
    const sampled = Math.floor(imageData.length / 480);
    const pct     = transparent / sampled;

    if (pct > 0.6 && !revealed) {
      autoReveal();
    }
  }

  function autoReveal() {
    revealed = true;

    // Smooth fade-out of canvas
    let alpha = 1;
    const fade = setInterval(() => {
      alpha -= 0.06;
      canvas.style.opacity = Math.max(0, alpha);
      if (alpha <= 0) {
        clearInterval(fade);
        canvas.style.display = "none";
        if (label) label.style.display = "none";
        launchConfetti();
      }
    }, 30);
  }

  function launchConfetti() {
    const colors = ["#D4AF37","#FF6B6B","#7B1113","#E8CC6A","#FF9E9E","#FFF"];
    const rect   = wrapper.getBoundingClientRect();

    for (let i = 0; i < 30; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      const angle = (Math.random() * 360) * Math.PI / 180;
      const dist  = 60 + Math.random() * 120;
      piece.style.cssText = `
        left: ${rect.left + rect.width / 2}px;
        top:  ${rect.top  + rect.height / 2}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        --tx: ${Math.cos(angle) * dist}px;
        --ty: ${Math.sin(angle) * dist}px;
        --r:  ${Math.random() * 720}deg;
        animation-delay: ${Math.random() * 0.3}s;
        width:  ${5 + Math.random() * 8}px;
        height: ${5 + Math.random() * 8}px;
        border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
      `;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1500);
    }

    showToast("🎊 शुभ विवाह! 21 जून 2026 · रात्रि 9:00 बजे");
  }

  // Event listeners — mouse
  canvas.addEventListener("mousedown",  e => { isScratching = true;  onStart(e); });
  canvas.addEventListener("mousemove",  e => { if (isScratching) onMove(e); });
  canvas.addEventListener("mouseup",    () => { isScratching = false; });
  canvas.addEventListener("mouseleave", () => { isScratching = false; });

  // Event listeners — touch (prevent scroll while scratching)
  canvas.addEventListener("touchstart", e => {
    e.preventDefault();
    isScratching = true;
    onStart(e);
  }, { passive: false });

  canvas.addEventListener("touchmove", e => {
    e.preventDefault();
    if (isScratching) onMove(e);
  }, { passive: false });

  canvas.addEventListener("touchend", () => { isScratching = false; });

  function onStart(e) {
    if (!hasStarted) {
      hasStarted = true;
      if (hint)  { hint.style.display  = "none"; }
      if (label) { label.textContent   = "👆 खरोंचते रहें..."; }
    }
    const pos = getPos(e);
    scratch(pos.x, pos.y);
  }

  function onMove(e) {
    const pos = getPos(e);
    scratch(pos.x, pos.y);
  }

  // Size canvas correctly after wrapper is rendered
  requestAnimationFrame(() => {
    resize();
  });

  // Re-size on window resize
  window.addEventListener("resize", resize, { passive: true });
}

// ============================================
// BUTTON ANIMATIONS — RIPPLE + SPARKLE
// ============================================
const SPARKLE_CHARS = ["✦","✧","★","✸","✺","❋","✿","⋆"];

function addRippleEffect(btn, event) {
  const rect = btn.getBoundingClientRect();
  const x    = (event.clientX || rect.left + rect.width / 2)  - rect.left;
  const y    = (event.clientY || rect.top  + rect.height / 2) - rect.top;
  const size = Math.max(rect.width, rect.height) * 2;

  const ripple = document.createElement("span");
  ripple.className = "btn-ripple";
  ripple.style.cssText = `
    width:  ${size}px;
    height: ${size}px;
    left:   ${x - size / 2}px;
    top:    ${y - size / 2}px;
  `;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

function addSparkleParticles(btn, count = 8) {
  const rect = btn.getBoundingClientRect();
  const cx   = rect.left + rect.width  / 2;
  const cy   = rect.top  + rect.height / 2;

  for (let i = 0; i < count; i++) {
    const angle  = (i / count) * Math.PI * 2 + Math.random() * 0.5;
    const dist   = 50 + Math.random() * 60;
    const delay  = Math.random() * 200;

    const spark  = document.createElement("div");
    spark.className = "sparkle-particle";
    spark.textContent = SPARKLE_CHARS[Math.floor(Math.random() * SPARKLE_CHARS.length)];
    spark.style.cssText = `
      left: ${cx}px;
      top:  ${cy}px;
      color: #D4AF37;
      --sx: ${Math.cos(angle) * dist}px;
      --sy: ${Math.sin(angle) * dist}px;
      --sr: ${Math.random() * 360}deg;
      animation-delay: ${delay}ms;
    `;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 900 + delay);
  }
}

// Attach ripple + sparkle to all CTA buttons (event delegation)
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".cta-btn, .open-btn");
  if (btn && btn.id !== "open-btn") { // open-btn handled separately
    addRippleEffect(btn, e);
    addSparkleParticles(btn, 6);
  }
}, true);

// ============================================
// PARALLAX (init called after content visible)
// ============================================
// (defined above as initParallax)

// ============================================
// TYPEWRITER — Footer couple name
// ============================================
function startTypewriter() {
  const el = document.querySelector(".footer-couple");
  if (!el) return;

  const original = "कुमोद ❤️ पुजा";

  // Watch for visibility
  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      obs.disconnect();
      el.textContent = "";

      let i = 0;
      // Use Array.from to handle multi-byte emoji correctly
      const chars = Array.from(original);

      const tick = setInterval(() => {
        el.textContent += chars[i];
        i++;
        if (i >= chars.length) {
          clearInterval(tick);
          // Remove blinking cursor class after a delay
          setTimeout(() => el.classList.add("typing-done"), 1500);
        }
      }, 80);
    }
  }, { threshold: 0.5 });

  obs.observe(el);
}

// ============================================
// BACK TO TOP
// ============================================
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 400);
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ============================================
// CTA BUTTON ACTIONS
// ============================================

// Maps
document.querySelectorAll(".btn-maps").forEach(btn => {
  btn.addEventListener("click", () => window.open(WEDDING_DATA.mapsUrl, "_blank"));
});

// Baraat Maps
document.querySelectorAll(".btn-baraat-maps").forEach(btn => {
  btn.addEventListener("click", () => {
    window.open("https://www.google.com/maps/search/Pipraulia+Chandanpur+Rosada+Samastipur+Bihar", "_blank");
  });
});

// UPI — name modal → intent on mobile, QR on desktop / fallback
const isMobileDevice = /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent)
                       || ('ontouchstart' in window && navigator.maxTouchPoints > 0);

// ── Modal elements ──
const shagunModal   = document.getElementById("shagun-modal");
const shagunInput   = document.getElementById("shagun-name-input");
const shagunError   = document.getElementById("shagun-name-error");
const shagunCancel  = document.getElementById("shagun-modal-cancel");
const shagunConfirm = document.getElementById("shagun-modal-confirm");

function openShagunModal() {
  shagunModal.removeAttribute("aria-hidden");
  shagunModal.classList.add("open");
  shagunInput.value = "";
  shagunInput.classList.remove("error");
  shagunError.textContent = "";
  // Focus input after transition
  setTimeout(() => shagunInput.focus(), 320);
}

function closeShagunModal() {
  shagunModal.classList.remove("open");
  shagunModal.setAttribute("aria-hidden", "true");
}

// Close on overlay click (outside card)
shagunModal.addEventListener("click", (e) => {
  if (e.target === shagunModal) closeShagunModal();
});

// Close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && shagunModal.classList.contains("open")) closeShagunModal();
});

shagunCancel.addEventListener("click", closeShagunModal);

shagunConfirm.addEventListener("click", () => processShagun());

// Also allow Enter key in input
shagunInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") processShagun();
  // Clear error on type
  shagunInput.classList.remove("error");
  shagunError.textContent = "";
});

function buildUpiIntent(name) {
  const note = `Shagun from ${name} - Kumod & Puja Wedding 21 Jun 2026`;
  return `upi://pay?pa=9135086955@upi&pn=Kumod%20Kumar&tn=${encodeURIComponent(note)}&cu=INR`;
}

// ── QR rendering ──
let qrRendered    = false;
let currentQrUrl  = "";

function renderUpiQR(upiUrl) {
  const img = document.getElementById("upi-qr-img");
  if (!img) return;

  // Skip if already rendered for same URL
  if (qrRendered && upiUrl === currentQrUrl) return;
  qrRendered   = false;
  currentQrUrl = upiUrl;

  // Show a loading placeholder
  img.style.opacity = "0.4";

  const apiFallback = () => {
    // qrserver.com — works without JS library, internet required
    const encoded = encodeURIComponent(upiUrl);
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=210x210&data=${encoded}&color=7B1113&bgcolor=FFF8ED&margin=6`;
    img.style.opacity = "1";
    qrRendered = true;
  };

  const tryQRLib = (attempts) => {
    if (window.QRCode) {
      QRCode.toDataURL(upiUrl, {
        width:  210,
        margin: 1,
        type:   "image/png",
        color:  { dark: "#7B1113", light: "#FFF8ED" },
      }, (err, dataUrl) => {
        if (err) {
          console.warn("QRCode.toDataURL error:", err);
          apiFallback();
        } else {
          img.src           = dataUrl;
          img.style.opacity = "1";
          qrRendered        = true;
        }
      });
    } else if (attempts < 12) {
      // Library still loading — retry every 250ms (3s total)
      setTimeout(() => tryQRLib(attempts + 1), 250);
    } else {
      // CDN never loaded (e.g. offline / file://) — use image API
      apiFallback();
    }
  };

  tryQRLib(0);
}

function showUpiQR(upiUrl, labelText) {
  const container = document.getElementById("upi-qr-container");
  const label     = document.getElementById("upi-qr-label");
  if (!container) return;
  if (label && labelText) label.textContent = labelText;

  // Show container FIRST so img has real dimensions before rendering
  container.classList.add("visible");

  // Then render (toDataURL works regardless of DOM visibility)
  renderUpiQR(upiUrl);

  setTimeout(() => container.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
}

// ── QR close button ──
const upiQrClose = document.getElementById("upi-qr-close");
if (upiQrClose) {
  upiQrClose.addEventListener("click", () => {
    const c = document.getElementById("upi-qr-container");
    if (c) c.classList.remove("visible");
  });
}

// ── Main flow after name is entered ──
function processShagun() {
  const name = shagunInput.value.trim();

  // Validate
  if (!name) {
    shagunInput.classList.add("error");
    shagunError.textContent = "⚠️ कृपया अपना नाम लिखें";
    shagunInput.focus();
    return;
  }
  if (name.length < 2) {
    shagunInput.classList.add("error");
    shagunError.textContent = "⚠️ कम से कम 2 अक्षर का नाम लिखें";
    shagunInput.focus();
    return;
  }

  closeShagunModal();

  const upiUrl = buildUpiIntent(name);

  if (isMobileDevice) {
    // Fire UPI intent — name is embedded in 'tn' (transaction note)
    window.location.href = upiUrl;
    // Fallback: show QR after 2.2s if user is still on page
    setTimeout(() => {
      showUpiQR(upiUrl, `📱 UPI ऐप नहीं खुली? QR स्कैन करें`);
    }, 2200);
  } else {
    // Desktop — show QR directly
    showUpiQR(upiUrl, `📱 QR स्कैन करें — ${name} का शगुन`);
  }
}

// ── Open modal on button click ──
document.querySelectorAll(".btn-upi").forEach(btn => {
  btn.addEventListener("click", () => openShagunModal());
});


// Call
document.querySelectorAll(".btn-call").forEach(btn => {
  btn.addEventListener("click", () => { window.location.href = "tel:" + WEDDING_DATA.phone; });
});

// WhatsApp
document.querySelectorAll(".btn-whatsapp").forEach(btn => {
  btn.addEventListener("click", () => {
    const num = WEDDING_DATA.phone.replace("+", "");
    window.open(`https://wa.me/${num}?text=${WEDDING_DATA.whatsappMsg}`, "_blank");
  });
});

// Share
document.querySelectorAll(".btn-share").forEach(btn => {
  btn.addEventListener("click", () => {
    if (navigator.share) {
      navigator.share({
        title: WEDDING_DATA.shareTitle,
        text:  WEDDING_DATA.shareText,
        url:   WEDDING_DATA.shareUrl,
      }).catch(() => copyToClipboard(WEDDING_DATA.shareUrl));
    } else {
      copyToClipboard(WEDDING_DATA.shareUrl);
    }
  });
});

// Calendar (.ics)
document.querySelectorAll(".btn-calendar").forEach(btn => {
  btn.addEventListener("click", generateICS);
});

function generateICS() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Kumod Puja Wedding//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:kumod-puja-wedding-2026@wedding",
    "DTSTAMP:20260601T000000Z",
    "DTSTART;TZID=Asia/Kolkata:20260621T210000",
    "DTEND;TZID=Asia/Kolkata:20260622T060000",
    "SUMMARY:कुमोद ❤️ पुजा – शुभ विवाह",
    "DESCRIPTION:वर-वधू के शुभ विवाह में सादर आमंत्रण।\\nEr. कुमोद कुमार ❤️ Er. पुजा कुमारी\\n21 जून 2026",
    "LOCATION:सौभाग्य उत्सव हॉल\\, दमड़ीयचक\\, मसौढ़ी\\, पटना\\, बिहार",
    "GEO:25.2666;85.0218",
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    "DESCRIPTION:कल है कुमोद ❤️ पुजा का विवाह! 🎊",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR"
  ];

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = "Kumod-Puja-Wedding.ics";
  a.click();
  URL.revokeObjectURL(url);
  showToast("📅 कैलेंडर फ़ाइल डाउनलोड हो रही है...");
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text)
    .then(() => showToast("🔗 लिंक कॉपी हो गया!"))
    .catch(() => showToast("📋 लिंक: " + text));
}

// ============================================
// TOAST NOTIFICATION
// ============================================
let toastTimeout;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 3800);
}

// ============================================
// INIT
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  // Prevent scroll on welcome screen
  document.body.style.overflow = "hidden";

  // Start countdown (runs before content is visible too)
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Inject flip animation CSS
  const style = document.createElement("style");
  style.textContent = `
    @keyframes flip {
      0%   { transform: rotateX(0deg); }
      40%  { transform: rotateX(90deg); opacity: 0.3; }
      60%  { transform: rotateX(90deg); opacity: 0.3; }
      100% { transform: rotateX(0deg); }
    }
    .flip { animation: flip 0.35s ease; }

    /* Hide cursor blinking after typewriter done */
    .footer-couple.typing-done::after { display: none; }
  `;
  document.head.appendChild(style);
});
