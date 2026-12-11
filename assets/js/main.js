/* ==========================================================
   RETROGAMES FLORIPA
   Desenvolvimento: Falcon Seven — Agência Tech
   Arquivo: main.js
========================================================== */

/* ==========================================================
   01. PLAYER DO YOUTUBE — CARREGAMENTO SOB DEMANDA
========================================================== */

function initFeaturedVideo() {
  const videoTrigger = document.getElementById("video-trigger");
  const videoContainer = document.getElementById("featured-video");

  if (!videoTrigger || !videoContainer) return;

  videoTrigger.addEventListener("click", function (event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    const videoId = videoTrigger.dataset.videoId;

    if (!videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) return;

    event.preventDefault();

    const iframe = document.createElement("iframe");

    iframe.src =
      `https://www.youtube-nocookie.com/embed/${videoId}` + "?autoplay=1&playsinline=1&rel=0";

    iframe.title = "8 Videogames Retrô Baratos para comprar em 2026";

    iframe.allow =
      "accelerometer; autoplay; clipboard-write; " +
      "encrypted-media; gyroscope; picture-in-picture; web-share";

    iframe.referrerPolicy = "strict-origin-when-cross-origin";

    iframe.allowFullscreen = true;

    videoContainer.replaceChildren(iframe);

    iframe.focus();
  });
}

/* ==========================================================
   02. INICIALIZAÇÃO
========================================================== */

initFeaturedVideo();
