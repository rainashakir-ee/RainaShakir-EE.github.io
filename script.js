document.documentElement.classList.add("js");

const root = document.documentElement;
const nav = document.querySelector(".nav");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

/* Theme toggle (remembers choice, falls back to system preference) */
const safeGet = k => { try { return localStorage.getItem(k); } catch { return null; } };
const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const saved = safeGet("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = saved || (prefersDark ? "dark" : "light");

const themeBtn = document.createElement("button");
themeBtn.className = "theme-btn";
themeBtn.setAttribute("aria-label", "Toggle dark mode");
const syncIcon = () => { themeBtn.textContent = root.dataset.theme === "dark" ? "☀" : "☾"; };
syncIcon();
themeBtn.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  safeSet("theme", root.dataset.theme);
  syncIcon();
});
nav.insertBefore(themeBtn, menuBtn);

/* Mobile menu */
menuBtn?.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

/* Scroll progress bar */
const bar = document.createElement("div");
bar.className = "progress";
document.body.prepend(bar);
const onScroll = () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Reveal on scroll */
const revealEls = document.querySelectorAll(
  ".section-heading, .about-grid > *, .featured-project, .project-card, .skill-group, .timeline-item, .learning-grid > *, .contact-card"
);
revealEls.forEach(el => el.classList.add("reveal"));
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObs.observe(el));

/* Active nav link */
const links = [...navLinks.querySelectorAll("a")];
const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => sectionObs.observe(s));

/* Cursor spotlight on project cards */
document.querySelectorAll(".project-card, .featured-project").forEach(card => {
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
