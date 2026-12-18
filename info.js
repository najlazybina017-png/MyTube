window.addEventListener("load", () => {
  const infoBtn = document.getElementById("infoBtn");
  const infoModal = document.getElementById("infoModal");
  const closeInfo = document.getElementById("closeInfo");

  if (infoBtn && infoModal) {
    infoBtn.onclick = () => {
      infoModal.style.display = "flex";
    };
  }

  if (closeInfo && infoModal) {
    closeInfo.onclick = () => {
      infoModal.style.display = "none";
    };
  }

  // Закрытие по клику на фон
  if (infoModal) {
    infoModal.onclick = (e) => {
      if (e.target === infoModal) infoModal.style.display = "none";
    };
  }
});

