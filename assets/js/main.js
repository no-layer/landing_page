// Custom cursor
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX - 4 + "px";
  cursor.style.top = e.clientY - 4 + "px";
});

document.querySelectorAll("a, button").forEach((el) => {
  el.addEventListener(
    "mouseenter",
    () => (cursor.style.transform = "scale(3)"),
  );
  el.addEventListener(
    "mouseleave",
    () => (cursor.style.transform = "scale(1)"),
  );
});

// Scroll animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 100);
      }
    });
  },
  { threshold: 0.1 },
);

document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));

// Audit form
function handleAudit() {
  const inputs = document.querySelectorAll(".audit-form input");
  const name = inputs[0].value.trim();
  const phone = inputs[1].value.trim();
  if (!name || !phone) {
    alert("Mohon isi nama bisnis dan nomor WhatsApp Anda.");
    return;
  }
  const msg = `Halo NOLAYER, saya ingin mendaftar Free Audit untuk bisnis *${name}*. Nomor WA: ${phone}`;
  window.open(
    `https://wa.me/628xxxxxxxxxx?text=${encodeURIComponent(msg)}`,
    "_blank",
  );
}

// Smooth number counter animation
function animateCounter(el, target, suffix = "") {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

// Trigger counter on stat visibility
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target.querySelector(".stat-number");
        if (el && !el.dataset.animated) {
          el.dataset.animated = true;
          const text = el.textContent;
          if (text === "40+") animateCounter(el, 40, "+");
          else if (text === "60%") animateCounter(el, 60, "%");
        }
      }
    });
  },
  { threshold: 0.5 },
);

document
  .querySelectorAll(".stat-big")
  .forEach((el) => statObserver.observe(el));
