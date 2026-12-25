// Sélection des éléments du menu
const menuButton = document.getElementById("menu-button");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".liens a");

// Ouvrir et fermer le menu mobile
menuButton.addEventListener("click", function () {
    navbar.classList.toggle("ouvert");

    if (navbar.classList.contains("ouvert")) {
        menuButton.innerHTML = '<i class="bi bi-x-lg"></i>';
        menuButton.setAttribute("aria-expanded", "true");
    } else {
        menuButton.innerHTML = '<i class="bi bi-list"></i>';
        menuButton.setAttribute("aria-expanded", "false");
    }
});

// Fermer le menu quand on clique sur un lien
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("ouvert");

        menuButton.innerHTML = '<i class="bi bi-list"></i>';
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// Afficher automatiquement l'année actuelle
const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Préparer un email dans Gmail
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = contactForm.querySelector("#nom").value.trim();
        const email = contactForm.querySelector("#email").value.trim();
        const subject = contactForm.querySelector("#sujet").value.trim();
        const message = contactForm.querySelector("#message").value.trim();
        const body = `Nom : ${name}\nAdresse email : ${email}\n\n${message}`;
        const gmailUrl = new URL("https://mail.google.com/mail/");

        gmailUrl.searchParams.set("view", "cm");
        gmailUrl.searchParams.set("fs", "1");
        gmailUrl.searchParams.set("to", "farah.belghith.9@gmail.com");
        gmailUrl.searchParams.set("su", subject);
        gmailUrl.searchParams.set("body", body);

        const gmailWindow = window.open(gmailUrl.toString(), "_blank");

        if (!gmailWindow) {
            formMessage.textContent =
                "Gmail n'a pas pu s'ouvrir. Autorisez les fenêtres pop-up puis réessayez.";
            return;
        }

        gmailWindow.opener = null;
        formMessage.textContent =
            "Gmail s'est ouvert dans un nouvel onglet. Vérifiez le message puis cliquez sur Envoyer.";
    });
}