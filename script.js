const header = document.getElementById("site-header");
const revealItems = document.querySelectorAll(".reveal");
const year = document.getElementById("year");
const heroSlides = document.querySelectorAll(".hero-slide");
const gallerySlides = document.querySelectorAll(".gallery-slide");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));

if (heroSlides.length > 1) {
  let activeIndex = 0;
  setInterval(() => {
    heroSlides[activeIndex].classList.remove("is-active");
    activeIndex = (activeIndex + 1) % heroSlides.length;
    heroSlides[activeIndex].classList.add("is-active");
  }, 4200);
}

if (gallerySlides.length > 1) {
  let galleryIndex = 0;
  setInterval(() => {
    gallerySlides[galleryIndex].classList.remove("is-active");
    galleryIndex = (galleryIndex + 1) % gallerySlides.length;
    gallerySlides[galleryIndex].classList.add("is-active");
  }, 3600);
}

year.textContent = new Date().getFullYear();
