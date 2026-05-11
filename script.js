
/* =========================
   MOBILE NAVIGATION
========================= */

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to section...");
    });
});


/* =========================
   STICKY HEADER EFFECT
========================= */

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){
        header.style.background = "#2d004d";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
    }
    else{
        header.style.background = "#4b0082";
        header.style.boxShadow = "none";
    }

});


/* =========================
   ACTIVE NAVIGATION LINK
========================= */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop - 200){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === `#${current}`){
            link.classList.add("active");
        }

    });

});


/* =========================
   CONTACT FORM VALIDATION
========================= */

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.querySelector('input[type="text"]').value;
    const email = document.querySelector('input[type="email"]').value;
    const message = document.querySelector("textarea").value;

    if(name === "" || email === "" || message === ""){
        alert("Please fill in all required fields.");
    }
    else{
        alert("Message sent successfully!");
        form.reset();
    }

});


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
    ".service-card, .portfolio-item, .pricing-card, .testimonial-card"
);

function revealOnScroll(){

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){
            element.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);


/* =========================
   BUTTON HOVER EFFECT
========================= */

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {
        button.style.transform = "scale(1.05)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "scale(1)";
    });

});


/* =========================
   DYNAMIC YEAR IN FOOTER
========================= */

const footerYear = new Date().getFullYear();

const footerText = document.querySelector("footer p");

footerText.innerHTML =
`&copy; ${footerYear} Purple Muse Graphics. All Rights Reserved.`;


/* =========================
   PORTFOLIO IMAGE CLICK
========================= */

const portfolioItems = document.querySelectorAll(".portfolio-item");

portfolioItems.forEach((item, index) => {

    item.addEventListener("click", () => {
        alert(`Portfolio Project ${index + 1}`);
    });

});


/* =========================
   SERVICE CARD INTERACTION
========================= */

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.backgroundColor = "#f3e8ff";
    });

    card.addEventListener("mouseleave", () => {
        card.style.backgroundColor = "white";
    });

});


/* =========================
   LOADING ANIMATION
========================= */

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});


/* =========================
   INITIAL SETTINGS
========================= */

document.body.style.opacity = "0";
document.body.style.transition = "0.5s ease";