/**
 * KodaLab — Interacciones y enlace directo a WhatsApp
 * Cambia el número abajo (código de país + número sin espacios ni "+").
 */
const WHATSAPP_NUMBER = "573176591303";

(() => {
  "use strict";

  /**
   * Construye la URL oficial de WhatsApp con texto codificado.
   * @param {string} message
   * @returns {string}
   */
  function buildWhatsAppUrl(message) {
    const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  }

  /**
   * 1. Enlaces directos a WhatsApp (header, hero, proyectos, footer, flotante).
   */
  function initDirectWhatsAppLinks() {
    const links = document.querySelectorAll("[data-wa-link]");
    links.forEach((link) => {
      const defaultMsg =
        link.getAttribute("data-wa-message") ||
        "Hola KodaLab, quiero conversar sobre un proyecto para mi negocio.";
      link.setAttribute("href", buildWhatsAppUrl(defaultMsg));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });
  }

  /**
   * 2. Menú de navegación móvil accesible.
   */
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    if (!toggle || !mobileNav) return;

    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    };

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNav.hidden) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /**
   * 3. Formulario de contacto directo a WhatsApp (sin backend).
   */
  function initWhatsAppForm() {
    const form = document.getElementById("whatsappForm");
    const chipsContainer = document.getElementById("serviceChips");
    const feedback = document.getElementById("formFeedback");
    if (!form || !chipsContainer || !feedback) return;

    const chips = Array.from(chipsContainer.querySelectorAll(".chip"));

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const isPressed = chip.getAttribute("aria-pressed") === "true";
        chip.setAttribute("aria-pressed", String(!isPressed));
        if (feedback.textContent) {
          feedback.textContent = "";
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("clientName");
      const businessInput = document.getElementById("businessType");
      const messageInput = document.getElementById("clientMessage");

      const name = nameInput.value.trim();
      const business = businessInput.value.trim();
      const notes = messageInput.value.trim();
      const selectedServices = chips
        .filter((chip) => chip.getAttribute("aria-pressed") === "true")
        .map((chip) => chip.dataset.value);

      if (!name) {
        feedback.textContent = "Escribe tu nombre para continuar.";
        nameInput.focus();
        return;
      }

      if (!business) {
        feedback.textContent = "Indícanos tu tipo de negocio para continuar.";
        businessInput.focus();
        return;
      }

      if (selectedServices.length === 0) {
        feedback.textContent = "Selecciona al menos una opción en qué necesitas.";
        chips[0].focus();
        return;
      }

      const lines = [
        "Hola KodaLab, quiero cotizar un proyecto:",
        `- Nombre: ${name}`,
        `- Negocio: ${business}`,
        `- Necesito: ${selectedServices.join(", ")}`,
      ];

      if (notes) {
        lines.push(`- Detalle: ${notes}`);
      }

      const whatsappUrl = buildWhatsAppUrl(lines.join("\n"));
      feedback.textContent = "Abriendo WhatsApp con tu mensaje...";

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  /**
   * 4. Revelación suave al hacer scroll con IntersectionObserver.
   */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDirectWhatsAppLinks();
    initMobileMenu();
    initWhatsAppForm();
    initScrollReveal();
  });
})();
