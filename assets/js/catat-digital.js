/* ── Intersection Observer fade-up ── */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08 },
);
document.querySelectorAll(".fu").forEach((el) => io.observe(el));

/* ── Navbar active link highlight ── */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link-custom");
const observer2 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((l) => (l.style.color = ""));
        const active = document.querySelector(
          `.nav-link-custom[href="#${entry.target.id}"]`,
        );
        if (active) active.style.color = "var(--em-400)";
      }
    });
  },
  { threshold: 0.4 },
);
sections.forEach((s) => observer2.observe(s));

/* ── Smooth scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ── Ticker duplicate for seamless loop ── */
// Already duplicated inline in HTML for CSS animation approach
