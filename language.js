/* =========================
   SIMPLE MULTI-LANGUAGE (FR / EN)
========================= */

const translations = {
    fr: {
        about: "About",
        creations: "Créations",
        contact: "Contact",

        heroTitle: "Bienvenue sur mon univers",
        heroSubtitle: "Audio-visuel • Création • Passion • Culture",

        aboutTitle: "À propos",
        aboutText: "Ici tu peux raconter qui tu es, ton parcours en MMI et tes passions.",

        projectsTitle: "Mes Créations",
        projectsSubtitle: "Vidéo • Audio • 3D • Expérimentations",

        contactTitle: "Contact",
        contactSubtitle: "On peut collaborer, échanger ou créer ensemble",

        send: "Envoyer"
    },

    en: {
        about: "About",
        creations: "Projects",
        contact: "Contact",

        heroTitle: "Welcome to my universe",
        heroSubtitle: "Audiovisual • Creation • Passion • Culture",

        aboutTitle: "About me",
        aboutText: "Here you can describe who you are, your MMI journey and passions.",

        projectsTitle: "My Projects",
        projectsSubtitle: "Video • Audio • 3D • Experiments",

        contactTitle: "Contact",
        contactSubtitle: "Let’s collaborate, exchange or create together",

        send: "Send"
    }
};

/* =========================
   APPLY LANGUAGE
========================= */
function setLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    localStorage.setItem("lang", lang);
}

/* =========================
   INIT LANGUAGE
========================= */
const savedLang = localStorage.getItem("lang") || "fr";
setLanguage(savedLang);

/* =========================
   OPTIONAL: AUTO TOGGLE BUTTON
========================= */
const langToggle = document.querySelector("#langToggle");

if (langToggle) {
    langToggle.addEventListener("click", () => {
        const current = localStorage.getItem("lang") || "fr";
        const next = current === "fr" ? "en" : "fr";
        setLanguage(next);
    });
}