/* ==========================================================
   RETROGAMES FLORIPA
   CONTADORES ANIMADOS — REDES SOCIAIS
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const section = document.querySelector(".social-strip");
  const counters = document.querySelectorAll(".social-strip [data-counter]");

  if (!section || !counters.length) return;

  const duration = 2500;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches) return;

  let started = false;

  /* FORMATAÇÃO DOS NÚMEROS */

  function formatNumber(value) {
    return value.toLocaleString("pt-BR");
  }

  /* PREPARAR CONTADORES */

  counters.forEach((counter) => {
    counter.textContent = "0";
  });

  /* ANIMAÇÃO */

  function animateCounter(counter) {
    const target = Number(counter.dataset.counter);

    if (!Number.isFinite(target) || target < 0) return;

    let startTime = null;

    function update(timestamp) {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easing = 1 - Math.pow(1 - progress, 3);

      const current = Math.floor(target * easing);

      if (progress < 1 && !reducedMotion.matches) {
        counter.textContent = formatNumber(current);

        requestAnimationFrame(update);
      } else {
        counter.textContent = `${target / 1000} mil+`;
      }
    }

    requestAnimationFrame(update);
  }

  /* INICIAR CONTADORES */

  function startCounters() {
    if (started) return;

    started = true;

    counters.forEach(animateCounter);
  }

  /* DETECTAR ENTRADA NA TELA */

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCounters();

            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);
  } else {
    startCounters();
  }
});
