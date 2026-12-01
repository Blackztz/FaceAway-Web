// FaceAway - Interacciones básicas

document.addEventListener("DOMContentLoaded", () => {

    // Menú móvil
    const menu = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menu && navigation) {
        menu.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("open");

            menu.setAttribute("aria-expanded", String(isOpen));
        });
    }

    // Año del footer
    document.querySelectorAll(".current-year").forEach((year) => {
        year.textContent = new Date().getFullYear();
    });

    // Formulario de contacto
    const form = document.getElementById("contactForm");
    const message = document.getElementById("formMessage");

    if (form && message) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!form.checkValidity()) {
                message.textContent = "Revisa los campos requeridos.";
                message.classList.add("error");
                form.reportValidity();
                return;
            }

            const name = document.getElementById("nombre").value.trim();

            message.classList.remove("error");
            message.textContent =
                `Gracias, ${name}. Tu mensaje fue enviado correctamente.`;

            form.reset();
        });
    }

});