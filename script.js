// ============================================
// KUMOD ❤️ PUJA - Wedding Invitation Scripts
// Traditional Mithila + Madhubani Theme
// ============================================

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
// WELCOME SCREEN
// ============================================
const welcomeScreen = document.getElementById("welcome-screen");
const mainContent  = document.getElementById("main-content");
const openBtn      = document.getElementById("open-btn");

openBtn.addEventListener("click", openInvitation);

function openInvitation() {
  openBtn.textContent = "🙏 स्वागत है...";
  openBtn.disabled = true;

  setTimeout(() => {
    welcomeScreen.classList.add("hidden");
    mainContent.classList.add("visible");
    document.body.style.overflow = "auto";
    startPetals();
    initScrollReveal();
  }, 400);
}

// ============================================
// FLOATING PETALS
// ============================================
const petalColors = ["#FF6B6B","#FF8E8E","#FFB3B3","#D4AF37","#FFD700","#E8CC6A","#FF9E9E","#FFC0CB"];

function startPetals() {
  const container = document.querySelector(".petals-container");
  const count = window.innerWidth < 600 ? 12 : 20;

  for (let i = 0; i < count; i++) {
    setTimeout(() => createPetal(container), i * 600);
  }

  setInterval(() => createPetal(container), 2500);
}

function createPetal(container) {
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.width = (8 + Math.random() * 12) + "px";
  petal.style.height = (8 + Math.random() * 12) + "px";
  petal.style.background = petalColors[Math.floor(Math.random() * petalColors.length)];
  petal.style.borderRadius = Math.random() > 0.5 ? "50% 0 50% 0" : "50%";
  petal.style.animationDuration = (5 + Math.random() * 7) + "s";
  petal.style.animationDelay = (Math.random() * 2) + "s";
  petal.style.opacity = 0.5 + Math.random() * 0.5;
  container.appendChild(petal);
  setTimeout(() => petal.remove(), 14000);
}

// ============================================
// COUNTDOWN TIMER
// ============================================
function updateCountdown() {
  const now    = new Date();
  const target = WEDDING_DATA.targetDate;
  const diff   = target - now;

  if (diff <= 0) {
    document.getElementById("days").textContent    = "00";
    document.getElementById("hours").textContent   = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    return;
  }

  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  animateCounter("days",    days);
  animateCounter("hours",   hours);
  animateCounter("minutes", minutes);
  animateCounter("seconds", seconds);
}

let prevValues = { days: -1, hours: -1, minutes: -1, seconds: -1 };

function animateCounter(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  const padded = String(value).padStart(2, "0");
  if (prevValues[id] !== value) {
    el.classList.add("flip");
    setTimeout(() => el.classList.remove("flip"), 300);
    prevValues[id] = value;
  }
  el.textContent = padded;
}

// ============================================
// SCROLL REVEAL (IntersectionObserver)
// ============================================
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  revealEls.forEach(el => observer.observe(el));
}

// ============================================
// BACK TO TOP
// ============================================
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ============================================
// CTA ACTIONS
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

// UPI
document.querySelectorAll(".btn-upi").forEach(btn => {
  btn.addEventListener("click", () => {
    window.location.href = WEDDING_DATA.upiIntent;
    setTimeout(() => {
      showToast("UPI ऐप नहीं खुली? UPI ID: 9135086955@upi");
    }, 2000);
  });
});

// Call
document.querySelectorAll(".btn-call").forEach(btn => {
  btn.addEventListener("click", () => {
    window.location.href = "tel:" + WEDDING_DATA.phone;
  });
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
  const icsContent = [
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
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = "Kumod-Puja-Wedding.ics";
  a.click();
  URL.revokeObjectURL(url);
  showToast("📅 कैलेंडर फ़ाइल डाउनलोड हो रही है...");
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast("🔗 लिंक कॉपी हो गया!");
  }).catch(() => {
    showToast("📋 लिंक कॉपी करें: " + text);
  });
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
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 3500);
}

// ============================================
// ANIMATED DIYA IN WELCOME SCREEN
// ============================================
// (Pure CSS handled in styles.css, JS just triggers)

// ============================================
// INIT
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  // Prevent scroll on welcome
  document.body.style.overflow = "hidden";

  // Start countdown
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Add CSS for counter flip animation
  const style = document.createElement("style");
  style.textContent = `
    @keyframes flip {
      0% { transform: rotateX(0); }
      50% { transform: rotateX(90deg); }
      100% { transform: rotateX(0); }
    }
    .flip {
      animation: flip 0.3s ease;
    }
  `;
  document.head.appendChild(style);
});
