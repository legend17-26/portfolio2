/*=========================================================
  PREMIUM ANIMATIONS
=========================================================*/

"use strict";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/*=========================================================
  SCROLL REVEAL (side slide glass reveal)
=========================================================*/

function observeRevealElements() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal-left,.reveal-right,.reveal-up").forEach((item) => {
    if (!prefersReducedMotion) revealObserver.observe(item);
    else item.classList.add("active");
  });
}

function initScrollRevealForSelector(selector, oddClass, evenClass) {
  document.querySelectorAll(selector).forEach((el, index) => {
    if (prefersReducedMotion) {
      el.classList.add("active");
      return;
    }
    el.classList.add(index % 2 === 0 ? oddClass : evenClass);
  });
  observeRevealElements();
}

function initScrollReveal() {
  const revealConfigs = [
    { selector: ".timeline-item", odd: "reveal-left", even: "reveal-right" },
    { selector: ".achievement-card", odd: "reveal-left", even: "reveal-right" },
    { selector: ".about-image", classes: ["reveal-left"] },
    { selector: ".about-content", classes: ["reveal-right"] },
    { selector: ".research-card", classes: ["reveal-up"] },
    { selector: ".education-card", classes: ["reveal-up"] },
    { selector: ".stat-card", odd: "reveal-up", even: "reveal-up" },
    { selector: ".section-title", classes: ["reveal-up"] },
    { selector: ".info-card", odd: "reveal-up", even: "reveal-up" },
    { selector: ".contact-left", classes: ["reveal-left"] },
    { selector: ".contact-right", classes: ["reveal-right"] },
  ];

  revealConfigs.forEach((config) => {
    document.querySelectorAll(config.selector).forEach((el, index) => {
      if (prefersReducedMotion) {
        el.classList.add("active");
        return;
      }
      if (config.classes) el.classList.add(...config.classes);
      else if (config.odd && config.even) el.classList.add(index % 2 === 0 ? config.odd : config.even);
    });
  });

  observeRevealElements();
}

initScrollReveal();

/*=========================================================
  HERO PARALLAX (subtle, no background motion)
=========================================================*/

if (!prefersReducedMotion) {
  const hero = document.querySelector(".hero");

  document.addEventListener("mousemove", (e) => {
    if (!hero) return;
    const x = (window.innerWidth / 2 - e.clientX) / 45;
    const y = (window.innerHeight / 2 - e.clientY) / 45;
    const profile = document.querySelector(".profile-wrapper");
    if (profile) profile.style.transform = `translate(${x / 4}px,${y / 4}px)`;
  });
}

/*=========================================================
  FLOATING ELEMENTS
=========================================================*/

document.querySelectorAll(".floating-card").forEach((card, index) => {
  card.style.animationDelay = `${index * 0.5}s`;
});

/*=========================================================
  MAGNETIC BUTTON
=========================================================*/

if (!prefersReducedMotion) {
  document.querySelectorAll(".primary-btn,.secondary-btn").forEach((button) => {
    button.addEventListener("mousemove", (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.18}px,${y * 0.18}px)`;
    });
    button.addEventListener("mouseleave", () => {
      button.style.transform = "translate(0,0)";
    });
  });
}

/*=========================================================
  CARD TILT
=========================================================*/

if (!prefersReducedMotion) {
  document.querySelectorAll(".glass-card,.project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = (y / rect.height - 0.5) * -10;
      const rotateY = (x / rect.width - 0.5) * 10;
      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1200px) rotateX(0) rotateY(0)";
    });
  });
}

/*=========================================================
  COUNTER
=========================================================*/

const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = +counter.dataset.target;
      let count = 0;
      const speed = Math.max(target / 120, 1);
      const update = () => {
        count += speed;
        if (count < target) {
          counter.innerText = Math.floor(count);
          requestAnimationFrame(update);
        } else {
          counter.innerText = target;
        }
      };
      update();
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.5 }
);
counters.forEach((counter) => counterObserver.observe(counter));

/*=========================================================
  IMAGE FLOAT
=========================================================*/

if (!prefersReducedMotion) {
  document.querySelectorAll(".profile-circle img,.about-image img").forEach((image) => {
    image.addEventListener("mouseenter", () => {
      image.style.transform = "scale(1.06) rotate(2deg)";
    });
    image.addEventListener("mouseleave", () => {
      image.style.transform = "scale(1) rotate(0deg)";
    });
  });
}

/*=========================================================
  SCROLL INDICATOR
=========================================================*/

window.addEventListener("scroll", () => {
  const indicator = document.querySelector(".scroll-indicator");
  if (!indicator) return;
  indicator.style.opacity = window.scrollY > 150 ? "0" : "1";
});

/*=========================================================
  PAGE FADE
=========================================================*/

if (!prefersReducedMotion) {
  window.addEventListener("load", () => {
    document.body.animate(
      [
        { opacity: 0, transform: "translateY(16px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 800, easing: "ease-out" }
    );
  });
}

/*=========================================================
  GLOW ON SCROLL
=========================================================*/

const glowCards = document.querySelectorAll(".glass-card,.project-card");
window.addEventListener("scroll", () => {
  glowCards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      card.style.boxShadow = "0 20px 60px rgba(0,229,255,.14)";
    }
  });
});

console.log("Premium Animations Loaded ✨");
