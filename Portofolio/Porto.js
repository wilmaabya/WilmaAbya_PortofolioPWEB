

// Hero Typing  
const heroText = document.querySelector(".hero-text h1");
if (heroText) {
    const text = heroText.innerText;
    heroText.innerText = "";
    let i = 0;
    
    function typeEffect() {
        if (i < text.length) {
            heroText.innerText += text.charAt(i);
            i++;
        setTimeout(typeEffect, 100);
        }
    }
    typeEffect();
}

// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } 
    else {
        header.classList.remove("scrolled");
    }
});

// HERO TEXT ANIMATION 
document.addEventListener("DOMContentLoaded", () => {
    const heroText = document.querySelector(".hero-text");
    const heroImage = document.querySelector(".hero-image img");

// kasih animasi awal
    heroText.style.opacity = "0";
    heroText.style.transform = "translateY(80px)";
    heroImage.style.opacity = "0";
    heroImage.style.transform = "translateX(50px)";

setTimeout(() => {
    heroText.style.transition = "all 1s ease";
    heroText.style.opacity = "1";
    heroText.style.transform = "translateY(0)";
}, 300);

setTimeout(() => {
    heroImage.style.transition = "all 1s ease";
    heroImage.style.opacity = "1";
    heroImage.style.transform = "translateX(0)";
}, 600);
});

// SCROLL REVEAL ANIMATION
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.8;

sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerBottom) {
        section.classList.add("show");
    }
    });
});
