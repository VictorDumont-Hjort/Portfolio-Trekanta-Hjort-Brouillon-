/* =========================
   SMOOTH SCROLL NAV LINKS
========================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

/* =========================
   SIMPLE FORM FEEDBACK
   (évite reload + fake UX propre)
========================= */
const form = document.querySelector(".contact-form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const button = form.querySelector("button");

        if (button) {
            button.textContent = "Envoyé ✔";
            button.style.background = "#7CFFB2";
        }

        setTimeout(() => {
            form.reset();
            if (button) {
                button.textContent = "Envoyer";
                button.style.background = "";
            }
        }, 2000);
    });
}

/* =========================
   REVEAL ON SCROLL (simple)
========================= */
const elements = document.querySelectorAll(".project-card, section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.1
});

elements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "0.6s ease";
    observer.observe(el);
});