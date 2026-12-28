// 1. Mobile Navigation Menu Toggle (works on all pages)
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });
}

// 2. Contact Form Handling (only runs on contact.html)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop page refresh
    const name = document.getElementById("name").value.trim();
    formStatus.textContent = "Thank you, " + name + "! Your message has been received.";
    contactForm.reset();
  });
}