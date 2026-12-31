function initContactForm() {
  const form = document.getElementById("contactForm");

  // Si el formulario no existe en la vista actual, detenemos la ejecución
  if (!form) return;

  // Inicializar íconos
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // Elementos del DOM
  const stepContents = [
    document.getElementById("stepContent1"),
    document.getElementById("stepContent2"),
  ];
  const dots = [
    document.getElementById("step1-dot"),
    document.getElementById("step2-dot"),
  ];

  const stepLabel = document.getElementById("stepLabel");
  const selectServicio = document.getElementById("servicio");
  const inputUbicacion = document.getElementById("ubicacion");
  const message = document.getElementById("mensaje");
  const counter = document.getElementById("messageCounter");
  const success = document.getElementById("successMessage");

  let currentStep = 1;

  // Cambiar entre pasos
  function goToStep(step) {
    currentStep = step;

    stepContents.forEach((content, index) => {
      content.classList.toggle("hidden", index !== step - 1);
    });

    dots.forEach((dot, index) => {
      if (index < step) {
        dot.classList.remove("bg-slate-200");
        dot.classList.add("bg-[#061C6D]");
      } else {
        dot.classList.remove("bg-[#061C6D]");
        dot.classList.add("bg-slate-200");
      }
    });

    stepLabel.textContent = `Paso ${step} de 2`;
  }

  // Contador de caracteres
  message.addEventListener("input", () => {
    counter.textContent = `${message.value.length} / 1000`;
  });

  // Función para mostrar un ligero error visual (borde rojo)
  function showError(element) {
    element.focus();
    element.classList.add("border-red-400", "ring-red-100");
    setTimeout(() => {
      element.classList.remove("border-red-400", "ring-red-100");
    }, 1500);
  }

  // Validación y paso al siguiente módulo
  document.getElementById("continueStep1").addEventListener("click", () => {
    // 1. Validar que se haya seleccionado un servicio
    if (!selectServicio.value) {
      showError(selectServicio);
      return;
    }

    // 2. Validar que la ubicación no esté vacía
    if (!inputUbicacion || inputUbicacion.value.trim().length === 0) {
      showError(inputUbicacion);
      return;
    }

    // 3. Validar largo del mensaje (mínimo 10 caracteres)
    if (message.value.trim().length < 10) {
      showError(message);
      return;
    }

    // Si pasa todas las validaciones, va al paso 2
    goToStep(2);
  });

  // Botón volver
  document
    .getElementById("backStep2")
    .addEventListener("click", () => goToStep(1));

  // Simulación de Envío
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = document.getElementById("submitButton");
    button.disabled = true;
    button.innerHTML = `
      <span>Enviando...</span>
      <i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i>
    `;
    lucide.createIcons();

    // Aquí iría tu petición fetch( POST ) real hacia la ruta Flask.
    await new Promise((resolve) => setTimeout(resolve, 900));

    form.classList.add("hidden");
    success.classList.remove("hidden");
    success.classList.add("flex");
  });

  // Resetear formulario
  document.getElementById("newMessage").addEventListener("click", () => {
    form.reset();
    currentStep = 1;
    counter.textContent = "0 / 1000";

    const button = document.getElementById("submitButton");
    button.disabled = false;
    button.innerHTML = `
      <span>Enviar consulta</span>
      <span class="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
        <i data-lucide="arrow-up-right" class="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
      </span>
    `;
    lucide.createIcons();

    success.classList.add("hidden");
    success.classList.remove("flex");
    form.classList.remove("hidden");

    goToStep(1);
  });
} // Fin de la función initContactForm

// Ejecutar al cargar la página por primera vez
document.addEventListener("DOMContentLoaded", initContactForm);

// Ejecutar cada vez que HTMX inyecta nuevo HTML
document.body.addEventListener("htmx:load", initContactForm);
