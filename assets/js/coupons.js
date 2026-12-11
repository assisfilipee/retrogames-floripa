/* ==========================================================
   RETROGAMES FLORIPA
   Sistema de Cupons
   Desenvolvimento: Falcon Seven — Agência Tech
   Arquivo: coupons.js
========================================================== */

function initCoupons() {
  const couponButtons = document.querySelectorAll(".copy-coupon");

  if (!couponButtons.length) return;

  couponButtons.forEach((button) => {
    const couponBox = button.closest(".coupon-box");

    if (!couponBox) return;

    const feedback = couponBox.querySelector(".coupon-feedback");
    const coupon = button.dataset.coupon;

    if (!coupon) return;

    let resetTimer;

    button.hidden = false;
    button.textContent = "Copiar cupom";

    button.addEventListener("click", async () => {
      clearTimeout(resetTimer);

      try {
        await navigator.clipboard.writeText(coupon);

        button.textContent = "Copiado!";

        button.classList.add("is-copied");
        couponBox.classList.add("is-copied");

        if (feedback) {
          feedback.textContent = "Cupom copiado com sucesso!";
        }
      } catch (error) {
        if (feedback) {
          feedback.textContent = "Não foi possível copiar. Utilize o código " + coupon;
        }
      }

      resetTimer = setTimeout(() => {
        button.textContent = "Copiar cupom";

        button.classList.remove("is-copied");
        couponBox.classList.remove("is-copied");

        if (feedback) {
          feedback.textContent = "";
        }
      }, 3000);
    });
  });
}

/* ==========================================================
   INICIALIZAÇÃO
========================================================== */

initCoupons();
