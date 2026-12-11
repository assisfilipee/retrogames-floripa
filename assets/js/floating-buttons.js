/* ==========================================================
   RETROGAMES FLORIPA
   BOTÕES FLUTUANTES E CONTATO COMERCIAL
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const backToTop = document.getElementById("back-to-top");

  const contactButton = document.getElementById("floating-contact-button");

  const contactBubble = document.getElementById("floating-contact-bubble");

  const modal = document.getElementById("contact-modal");

  const closeModal = document.getElementById("contact-modal-close");

  const form = document.getElementById("contact-form");

  const submitButton = document.getElementById("contact-form-submit");

  const formStatus = document.getElementById("contact-form-status");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let hideTimer;

  /* ========================================================
     SUBIR AO TOPO
  ======================================================== */

  if (backToTop) {
    function updateBackToTop() {
      backToTop.hidden = window.scrollY <= 350;
    }

    window.addEventListener("scroll", updateBackToTop, { passive: true });

    updateBackToTop();

    backToTop.addEventListener("click", () => {
      const start = document.getElementById("inicio");

      if (start) {
        start.setAttribute("tabindex", "-1");
        start.focus({ preventScroll: true });
      }

      window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches ? "instant" : "smooth",
      });
    });
  }

  /* ========================================================
     BALÃO DE CONTATO
  ======================================================== */

  function hideBubble() {
    clearTimeout(hideTimer);

    if (contactBubble) {
      contactBubble.classList.remove("is-visible");
    }
  }

  function showBubble() {
    if (!contactBubble || document.hidden || reducedMotion.matches || (modal && modal.open)) {
      return;
    }

    clearTimeout(hideTimer);

    contactBubble.classList.add("is-visible");

    hideTimer = setTimeout(hideBubble, 3000);
  }

  if (contactBubble) {
    setInterval(showBubble, 7000);
  }

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      hideBubble();
    }
  });

  /* ========================================================
     ABRIR MODAL
  ======================================================== */

  if (contactButton && modal) {
    contactButton.addEventListener("click", () => {
      if (modal.open) return;

      hideBubble();

      modal.showModal();

      document.body.classList.add("contact-modal-open");

      document.getElementById("contact-name")?.focus();
    });
  }

  /* ========================================================
     FECHAR MODAL
  ======================================================== */

  if (modal && closeModal) {
    closeModal.addEventListener("click", () => {
      modal.close();
    });

    modal.addEventListener("close", () => {
      document.body.classList.remove("contact-modal-open");

      contactButton?.focus({ preventScroll: true });
    });
  }

  /* ========================================================
     ENVIO DO FORMULÁRIO
  ======================================================== */

  if (form && submitButton && formStatus) {
    const submitText = submitButton.querySelector("span");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (submitButton.disabled) return;

      if (!form.reportValidity()) return;

      formStatus.textContent = "";

      /* AMBIENTE LOCAL */

      const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);

      if (isLocal) {
        formStatus.textContent =
          "Formulário validado. O envio real será habilitado após a publicação no Netlify.";

        return;
      }

      /* INICIAR ENVIO */

      submitButton.disabled = true;

      if (submitText) {
        submitText.textContent = "Enviando...";
      }

      try {
        const formData = new FormData(form);

        const body = new URLSearchParams(formData).toString();

        const response = await fetch("/", {
          method: "POST",

          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },

          body,
        });

        if (!response.ok) {
          throw new Error("Falha no envio do formulário.");
        }

        /* SUCESSO */

        form.reset();

        formStatus.textContent = "Mensagem recebida! Obrigado pelo seu interesse em uma parceria.";
      } catch (error) {
        /* ERRO */

        formStatus.textContent = "Não foi possível enviar sua mensagem. Tente novamente.";

        console.error("Erro no formulário:", error);
      } finally {
        submitButton.disabled = false;

        if (submitText) {
          submitText.textContent = "Enviar mensagem";
        }
      }
    });
  }
});
