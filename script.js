
// Mobile Navigation Menu

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("open");

});


// Close Menu After Clicking Link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

    });

});


// Current Year

document.getElementById("year").textContent =
    new Date().getFullYear();


// Contact Form

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("visitorName").value;

    const message = document.getElementById("formNote");

    message.textContent =
        "Thank you " + name + "! Your message form is submitted.";

    contactForm.reset();

});
