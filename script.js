// Mendrah Projects: small site behaviours (no dependencies)

// Current year in the footer
document.querySelectorAll("[data-year]").forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Mobile menu
const menuBtn = document.querySelector(".menu");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  const setOpen = open => {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "✕" : "☰";
  };
  menuBtn.addEventListener("click", () => setOpen(!navLinks.classList.contains("open")));
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
}

// Highlight the nav link for the section in view (home page)
const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
if (sectionLinks.length && "IntersectionObserver" in window) {
  const byId = new Map(sectionLinks.map(a => [a.getAttribute("href").slice(1), a]));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach(a => a.classList.remove("active"));
      byId.get(entry.target.id)?.classList.add("active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  byId.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

// Gallery lightbox (property page)
const lightbox = document.querySelector(".lightbox");
const galleryButtons = [...document.querySelectorAll(".gallery-item button")];

if (lightbox && galleryButtons.length) {
  const lbImg = lightbox.querySelector("img");
  const lbCaption = lightbox.querySelector("figcaption");
  let index = 0;
  let lastFocus = null;

  const show = i => {
    index = (i + galleryButtons.length) % galleryButtons.length;
    const img = galleryButtons[index].querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = `${img.alt} · ${index + 1} / ${galleryButtons.length}`;
  };

  const open = i => {
    lastFocus = document.activeElement;
    show(i);
    lightbox.classList.add("open");
    document.body.classList.add("no-scroll");
    lightbox.querySelector(".lb-close").focus();
  };

  const close = () => {
    lightbox.classList.remove("open");
    document.body.classList.remove("no-scroll");
    lastFocus?.focus();
  };

  galleryButtons.forEach((btn, i) => btn.addEventListener("click", () => open(i)));
  lightbox.querySelector(".lb-close").addEventListener("click", close);
  lightbox.querySelector(".lb-prev").addEventListener("click", () => show(index - 1));
  lightbox.querySelector(".lb-next").addEventListener("click", () => show(index + 1));
  lightbox.addEventListener("click", e => { if (e.target === lightbox) close(); });

  document.addEventListener("keydown", e => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
}
