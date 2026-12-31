const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const heroContent = document.querySelector(".hero-content");
const backgroundVideo = document.querySelector(".site-background-video");
const animatedElements = document.querySelectorAll(
  ".feature-card, .reveal, .product-card, .video-section"
);
const productCards = document.querySelectorAll(".product-card");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reduceMotion.matches) {
  let ticking = false;
  let mouseX = 0;
  let mouseY = 0;

  const updateScrollEffects = () => {
    const scrollY = window.scrollY;

    if (backgroundVideo) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = maxScroll > 0 ? Math.max(0, Math.min(1, scrollY / maxScroll)) : 0;
      const parallaxDistance = Math.min(window.innerHeight * 0.2, 160);

      backgroundVideo.style.setProperty("--background-y", `${-scrollProgress * parallaxDistance + mouseY}px`);
      backgroundVideo.style.setProperty("--background-x", `${mouseX}px`);
    }

    if (heroContent) {
      heroContent.style.setProperty("--scroll-y", `${scrollY * -0.1}px`);
    }

    ticking = false;
  };

  const requestScrollUpdate = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  };

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  window.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 25;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 20;
    requestScrollUpdate();
  });
  updateScrollEffects();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  }, { threshold: 0.15 });

  animatedElements.forEach((element) => observer.observe(element));

  const hero = document.querySelector(".hero");
  if (hero && heroContent) {
    hero.addEventListener("mousemove", (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      heroContent.style.setProperty("--mouse-x", `${x * 18}px`);
      heroContent.style.setProperty("--mouse-y", `${y * 14}px`);
    });

    hero.addEventListener("mouseleave", () => {
      heroContent.style.setProperty("--mouse-x", "0px");
      heroContent.style.setProperty("--mouse-y", "0px");
    });
  }

  productCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      card.style.setProperty("--rotate-x", `${(0.5 - y) * 12}deg`);
      card.style.setProperty("--rotate-y", `${(x - 0.5) * 12}deg`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--rotate-x", "0deg");
      card.style.setProperty("--rotate-y", "0deg");
    });
  });
} else {
  backgroundVideo?.pause();
  animatedElements.forEach((element) => element.classList.add("is-visible"));
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    const targetId = href ? href.slice(1) : "";
    const target = targetId ? document.getElementById(targetId) : null;

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });
    }
  });
});
