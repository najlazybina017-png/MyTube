const urlInput = document.getElementById("urlInput");
const urlBtn = document.getElementById("urlBtn");
const player = document.getElementById("player");
const nowPlaying = document.getElementById("nowPlaying");

urlBtn.onclick = () => {
  const link = urlInput.value.trim();
  if (!link) return;

  // Если это Rutube
  if (link.includes("rutube.ru")) {
    let videoId = "";
    const match = link.match(/rutube\.ru\/video\/([a-zA-Z0-9]+)/);
    if (match) videoId = match[1];

    if (videoId) {
      const embed = "https://rutube.ru/play/embed/" + videoId;
      const iframe = document.createElement("iframe");
      iframe.src = embed;
      iframe.width = "100%";
      iframe.height = "240";
      iframe.frameBorder = "0";
      iframe.allowFullscreen = true;
      player.style.display = "none";
      const container = player.parentNode;
      const oldIframe = container.querySelector("iframe");
      if (oldIframe) oldIframe.remove();
      container.insertBefore(iframe, player);
      nowPlaying.textContent = "▶ Rutube видео";
    } else {
      alert("Не удалось распознать ссылку Rutube 😕");
    }
    urlInput.value = "";
    return;
  }

  // Если это YouTube
  if (link.includes("youtube.com") || link.includes("youtu.be")) {
    alert("YouTube пока не поддерживается 😕\nПопробуй Rutube или прямую ссылку .mp4");
    return;
  }

  // Если это прямая ссылка на видео
  if (link.match(/\.(mp4|webm|mov|m4v)(\?|$)/i)) {
    player.src = link;
    nowPlaying.textContent = "▶ " + link.split("/").pop();
    player.play();
    urlInput.value = "";
    return;
  }

  // Если не распознали
  alert("Не удалось распознать ссылку 😕\nПоддерживаются:\n• Прямые ссылки .mp4\n• Rutube (/video/...)");
};

