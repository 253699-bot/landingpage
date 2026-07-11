document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".carousel");
  const track = document.querySelector(".carousel-track");
  const slides = document.querySelectorAll(".carousel-slide");
  const previousButton = document.querySelector(".previous");
  const nextButton = document.querySelector(".next");
  const indicators = document.querySelectorAll(".indicator");

  let currentSlide = 0;
  let automaticCarousel = null;

  function showSlide(index) {
    if (!track || slides.length === 0) {
      return;
    }

    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }

    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("active", slideIndex === currentSlide);
    });

    indicators.forEach((indicator, indicatorIndex) => {
      indicator.classList.toggle("active", indicatorIndex === currentSlide);

      indicator.setAttribute(
        "aria-current",
        indicatorIndex === currentSlide ? "true" : "false",
      );
    });
  }

  function showNextSlide() {
    showSlide(currentSlide + 1);
  }

  function showPreviousSlide() {
    showSlide(currentSlide - 1);
  }

  function stopAutomaticCarousel() {
    if (automaticCarousel !== null) {
      clearInterval(automaticCarousel);
      automaticCarousel = null;
    }
  }

  function startAutomaticCarousel() {
    if (!track || slides.length <= 1) {
      return;
    }

    stopAutomaticCarousel();

    automaticCarousel = setInterval(() => {
      showNextSlide();
    }, 3500);
  }

  function restartAutomaticCarousel() {
    stopAutomaticCarousel();
    startAutomaticCarousel();
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      showNextSlide();
      restartAutomaticCarousel();
    });
  }

  if (previousButton) {
    previousButton.addEventListener("click", () => {
      showPreviousSlide();
      restartAutomaticCarousel();
    });
  }

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      showSlide(index);
      restartAutomaticCarousel();
    });
  });

  if (track && slides.length > 0) {
    showSlide(0);
    startAutomaticCarousel();
  }

  /* Pausa el carrusel cuando la pestaña no está visible */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutomaticCarousel();
    } else {
      startAutomaticCarousel();
    }
  });

  /* ==================================================
     FORMULARIO DE CONTACTO
  ================================================== */

  const contactForm = document.getElementById("form-contacto");
  const responseMessage = document.getElementById("form-response");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nombreInput = document.getElementById("nombre");
      const correoInput = document.getElementById("correo");
      const telefonoInput = document.getElementById("telefono");
      const preparatoriaInput = document.getElementById("preparatoria");
      const mensajeInput = document.getElementById("mensaje");

      if (
        !nombreInput ||
        !correoInput ||
        !telefonoInput ||
        !preparatoriaInput ||
        !mensajeInput
      ) {
        console.error("No se encontraron todos los campos del formulario.");

        return;
      }

      const formData = {
        nombre: nombreInput.value.trim(),
        correo: correoInput.value.trim(),
        telefono: telefonoInput.value.trim(),
        preparatoria: preparatoriaInput.value.trim(),
        mensaje: mensajeInput.value.trim(),
      };

      if (
        formData.nombre === "" ||
        formData.correo === "" ||
        formData.telefono === "" ||
        formData.preparatoria === "" ||
        formData.mensaje === ""
      ) {
        showFormMessage("Por favor, completa todos los campos.", "error");

        return;
      }

      if (formData.nombre.length < 3) {
        showFormMessage("El nombre debe tener al menos 3 caracteres.", "error");

        nombreInput.focus();
        return;
      }

      if (!validateEmail(formData.correo)) {
        showFormMessage(
          "Por favor, escribe un correo electrónico válido.",
          "error",
        );

        correoInput.focus();
        return;
      }

      if (!validatePhone(formData.telefono)) {
        showFormMessage("Escribe un número telefónico válido.", "error");

        telefonoInput.focus();
        return;
      }

      if (formData.mensaje.length < 10) {
        showFormMessage(
          "El mensaje debe tener al menos 10 caracteres.",
          "error",
        );

        mensajeInput.focus();
        return;
      }

      console.log("Datos listos para enviar:", formData);

      showFormMessage(
        `¡Gracias por tu interés, ${formData.nombre}! ` +
          `Hemos recibido tu solicitud. Pronto nos comunicaremos ` +
          `contigo al correo ${formData.correo}.`,
        "success",
      );

      contactForm.reset();
    });
  }

  function showFormMessage(message, type) {
    if (!responseMessage) {
      return;
    }

    responseMessage.textContent = message;
    responseMessage.className = `form-message ${type}`;
  }

  const yearElement = document.getElementById("anio-actual");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

function validateEmail(email) {
  const emailExpression = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailExpression.test(email);
}

function validatePhone(phone) {
  const cleanPhone = phone.replace(/[\s()+-]/g, "");
  const phoneExpression = /^\d{10,15}$/;

  return phoneExpression.test(cleanPhone);
}
