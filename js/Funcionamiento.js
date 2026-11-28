const SERVICE_ID = "service_j3cqw4g";
const TEMPLATE_ID = "template_ozmoyg7";
const PUBLIC_KEY = "vWJG86ADBL4h0kUGQ";

const form = document.getElementById("contact-form");

document.querySelectorAll("[data-open-privacy]").forEach(function(openButton) {
    const dialog = document.getElementById(openButton.getAttribute("aria-controls"));
    if (!dialog) {
        return;
    }

    openButton.addEventListener("click", function() {
        dialog.showModal();
    });

    dialog.querySelectorAll("[data-close-privacy]").forEach(function(closeButton) {
        closeButton.addEventListener("click", function() {
            dialog.close();
            openButton.focus();
        });
    });

    dialog.addEventListener("click", function(event) {
        if (event.target === dialog) {
            dialog.close();
            openButton.focus();
        }
    });
});

if (form) {
    const statusMessage = form.querySelector(".final-message");
    const submitButton = form.querySelector('button[type="submit"]');

    if (typeof emailjs === "undefined") {
        console.error("EmailJS no se pudo cargar; el formulario no puede enviar mensajes.");
        form.addEventListener("submit", function(event) {
            event.preventDefault();
            if (statusMessage) {
                statusMessage.textContent = "No se pudo conectar con el servicio de envío. Inténtalo más tarde.";
            }
        });
    } else {
        emailjs.init(PUBLIC_KEY);

        form.addEventListener("submit", async function(event) {
            event.preventDefault();
            submitButton.disabled = true;
            if (statusMessage) {
                statusMessage.textContent = "Enviando tu solicitud...";
            }

            try {
                await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form);
                form.reset();
                if (statusMessage) {
                    statusMessage.textContent = "Mensaje enviado con éxito.";
                }
                const counter = document.getElementById("char-counter");
                if (counter) {
                    counter.textContent = "0/1000 caracteres";
                }
            } catch (error) {
                console.error("No se pudo enviar el formulario:", error);
                if (statusMessage) {
                    statusMessage.textContent = "No se pudo enviar tu solicitud. Inténtalo de nuevo más tarde.";
                }
            } finally {
                submitButton.disabled = false;
            }
        });
    }

    const phoneInput = form.querySelector('input[name="telefono"]');
    if (phoneInput) {
        phoneInput.addEventListener("input", function() {
            this.value = this.value.replace(/\D/g, "");
        });
    }

    const textarea = form.querySelector("#mensaje-textarea");
    const counter = form.querySelector("#char-counter");

    if (textarea && counter) {
        textarea.addEventListener("input", function() {
            counter.textContent = `${this.value.length}/${textarea.maxLength} caracteres`;
        });
    }
}
