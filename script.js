/*
=========================================
 Chanpreet Singh Portfolio
 JavaScript File
=========================================
*/

console.log("Portfolio Loaded Successfully 🚀");

document.addEventListener("DOMContentLoaded", () => {

    console.log("DOM Ready ✅");

    // Sticky Navbar

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    });

});
// Active Navbar on Scroll

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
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

const roles = [
    "Software Engineer",
    "Full Stack Developer",
    "DSA Enthusiast",
    "Frontend Developer",
    "DevOps Learner"
];

let roleIndex = 0;
let charIndex = 0;
let typing = true;

const typingElement = document.getElementById("typing");

function typeEffect() {

    if (!typingElement) return;

    if (typing) {

        typingElement.textContent =
            roles[roleIndex].substring(0, charIndex++);

        if (charIndex > roles[roleIndex].length) {
            typing = false;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {

        typingElement.textContent =
            roles[roleIndex].substring(0, charIndex--);

        if (charIndex < 0) {
            typing = true;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, typing ? 90 : 40);
}

typeEffect();

// ===============================
// Scroll Reveal Animation
// ===============================

ScrollReveal().reveal(".hero-content", {
    delay: 200,
    distance: "60px",
    origin: "left",
    duration: 1000
});

ScrollReveal().reveal(".hero-image", {
    delay: 300,
    distance: "60px",
    origin: "right",
    duration: 1000
});

ScrollReveal().reveal(
    ".about-content, .about-image, .skill-card, .project-card, .contact-container",
    {
        delay: 200,
        distance: "50px",
        origin: "bottom",
        duration: 900,
        interval: 150
    }
);