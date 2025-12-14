// Navegación suave y toggle móvil
document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    const header = document.querySelector(".main-header");

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });

        // Cerrar menú al hacer click en un link
        navLinks.addEventListener("click", (e) => {
            if (e.target.tagName.toLowerCase() === "a") {
                navLinks.classList.remove("open");
            }
        });
    }

    // Scroll suave manual (para compensar header sticky)
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId.length > 1) {
                const section = document.querySelector(targetId);
                if (section) {
                    e.preventDefault();
                    const headerHeight = header ? header.offsetHeight : 0;
                    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
                    const offset = sectionTop - headerHeight - 10;

                    window.scrollTo({
                        top: offset,
                        behavior: "smooth",
                    });
                }
            }
        });
    });

    // Año automático en el footer
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Manejo de formulario de cotización
    const form = document.getElementById("quote-form");
    const formMessage = document.getElementById("form-message");

    if (form && formMessage) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            // Validación sencilla
            const nombre = form.nombre.value.trim();
            const email = form.email.value.trim();
            const telefono = form.telefono.value.trim();
            const servicio = form.servicio.value.trim();
            const mensaje = form.mensaje.value.trim();

            if (!nombre || !email || !telefono || !servicio || !mensaje) {
                showFormMessage(
                    "Por favor completa todos los campos para enviar tu cotización.",
                    "error"
                );
                return;
            }

            // Puedes adaptar esto a mailto, API o solo mensaje en pantalla.
            // En un sitio estático, mostramos confirmación y limpiamos el formulario.
            showFormMessage(
                "¡Gracias! Hemos recibido tu solicitud de cotización. Te contactaremos a la brevedad.",
                "success"
            );
            form.reset();
        });
    }

    function showFormMessage(text, type) {
        formMessage.textContent = text;
        formMessage.style.display = "block";

        if (type === "success") {
            formMessage.style.color = "var(--success)";
        } else if (type === "error") {
            formMessage.style.color = "var(--error)";
        } else {
            formMessage.style.color = "var(--text-main)";
        }
    }
});