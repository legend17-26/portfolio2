/* ==========================================================
   PREMIUM PORTFOLIO
   MAIN.JS
========================================================== */

"use strict";

/*==========================================================
LENIS SMOOTH SCROLL
==========================================================*/

let lenis = null;

function initLenis() {

if (typeof Lenis === "undefined") return;

lenis = new Lenis({
duration: 1.2,
easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
smoothWheel: true
});

function raf(time) {
lenis.raf(time);
requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function (e) {

const href = this.getAttribute("href");
if (href === "#") return;

e.preventDefault();
const target = document.querySelector(href);
if (!target) return;

if (lenis) {
lenis.scrollTo(target, { offset: -100 });
} else {
target.scrollIntoView({ behavior: "smooth" });
}

const nav = document.querySelector(".nav-links");
const menu = document.getElementById("menu-btn");
if (nav && nav.classList.contains("show")) {
nav.classList.remove("show");
if (menu) menu.classList.remove("open");
}

});

});

}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", initLenis);
} else {
initLenis();
}

/*==========================================================
PRELOADER
==========================================================*/

window.addEventListener("load", () => {

const preloader = document.getElementById("preloader");

setTimeout(() => {

preloader.classList.add("fade");

setTimeout(() => {
preloader.style.display = "none";
}, 1000);

}, 1200);

});

/*==========================================================
SCROLL PROGRESS BAR
==========================================================*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
const progress = totalHeight > 0 ? (window.pageYOffset / totalHeight) * 100 : 0;
progressBar.style.width = progress + "%";

});

/*==========================================================
STICKY NAVBAR + GLASS ON SCROLL
==========================================================*/

const header = document.querySelector("header");
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

if (window.scrollY > 80) {
header.style.padding = "12px 7%";
if (navbar) navbar.classList.add("scrolled");
} else {
header.style.padding = "18px 7%";
if (navbar) navbar.classList.remove("scrolled");
}

});

/*==========================================================
ACTIVE NAVIGATION
==========================================================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const top = window.scrollY;
const offset = section.offsetTop - 180;
const height = section.offsetHeight;

if (top >= offset && top < offset + height) {
current = section.getAttribute("id");
}

});

navLinks.forEach(link => {

link.classList.remove("active");
if (link.getAttribute("href") === "#" + current) {
link.classList.add("active");
}

});

});

/*==========================================================
BACK TO TOP
==========================================================*/

const backBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

backBtn.style.display = window.scrollY > 600 ? "flex" : "none";

});

backBtn.addEventListener("click", () => {

if (lenis) {
lenis.scrollTo(0);
} else {
window.scrollTo({ top: 0, behavior: "smooth" });
}

});

/*==========================================================
TYPING EFFECT
==========================================================*/

const words = [
"Full Stack Developer",
"UI / UX Designer",
"IoT & Cybersecurity",
"Problem Solver",
"Creative Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

const currentWord = words[wordIndex];

if (!deleting) {
typing.textContent = currentWord.substring(0, charIndex++);
if (charIndex > currentWord.length) {
deleting = true;
setTimeout(typeEffect, 1800);
return;
}
} else {
typing.textContent = currentWord.substring(0, charIndex--);
if (charIndex === 0) {
deleting = false;
wordIndex = (wordIndex + 1) % words.length;
}
}

setTimeout(typeEffect, deleting ? 40 : 90);

}

typeEffect();

/*==========================================================
CUSTOM CURSOR
==========================================================*/

const cursor = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");

if (cursor && outline && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

let mouseX = 0;
let mouseY = 0;

window.addEventListener("mousemove", (e) => {
mouseX = e.clientX;
mouseY = e.clientY;
cursor.style.left = mouseX + "px";
cursor.style.top = mouseY + "px";
});

function animateCursor() {
outline.style.left = mouseX + "px";
outline.style.top = mouseY + "px";
requestAnimationFrame(animateCursor);
}

animateCursor();

document.querySelectorAll("a,button,.glass-card").forEach(el => {

el.addEventListener("mouseenter", () => {
outline.style.width = "60px";
outline.style.height = "60px";
});

el.addEventListener("mouseleave", () => {
outline.style.width = "36px";
outline.style.height = "36px";
});

});

}

/*==========================================================
RIPPLE EFFECT
==========================================================*/

document.querySelectorAll("button,.primary-btn,.secondary-btn").forEach(button => {

button.addEventListener("click", (e) => {

const ripple = document.createElement("span");
const rect = button.getBoundingClientRect();
const size = Math.max(rect.width, rect.height);

ripple.style.width = size + "px";
ripple.style.height = size + "px";
ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
ripple.style.top = (e.clientY - rect.top - size / 2) + "px";
ripple.className = "ripple";

button.appendChild(ripple);

setTimeout(() => ripple.remove(), 700);

});

});

/*==========================================================
MOBILE MENU
==========================================================*/

const menu = document.getElementById("menu-btn");
const nav = document.querySelector(".nav-links");

if (menu && nav) {

menu.addEventListener("click", () => {
nav.classList.toggle("show");
menu.classList.toggle("open");
});

navLinks.forEach(link => {
link.addEventListener("click", () => {
nav.classList.remove("show");
menu.classList.remove("open");
});
});

}

/*==========================================================
CONTACT FORM
==========================================================*/

const form = document.getElementById("contactForm");

if (form) {

form.addEventListener("submit", (e) => {

e.preventDefault();
showNotification("✅ Message Sent Successfully!", "success");
form.reset();

});

}

/*==========================================================
NOTIFICATION SYSTEM
==========================================================*/

function showNotification(message, type) {

const toast = document.createElement("div");
toast.className = "toast " + type;
toast.innerHTML = message;
document.body.appendChild(toast);

setTimeout(() => toast.classList.add("show"), 100);

setTimeout(() => {
toast.classList.remove("show");
setTimeout(() => toast.remove(), 500);
}, 3000);

}

/*==========================================================
IMAGE FALLBACK
==========================================================*/

const PLACEHOLDER = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop";
const PROFILE_PLACEHOLDER = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop";

document.querySelectorAll("img").forEach(img => {

img.addEventListener("error", function onError() {
if (this.dataset.fallbackApplied) return;
this.dataset.fallbackApplied = "true";
const isProfile = this.closest(".profile-circle,.about-image,.contact-left");
this.src = isProfile ? PROFILE_PLACEHOLDER : PLACEHOLDER;
}, { once: false });

});

/*==========================================================
DYNAMIC YEAR
==========================================================*/

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

console.log(
"%cPremium Portfolio Loaded Successfully 🚀",
"color:#00E5FF;font-size:18px;font-weight:bold;"
);
