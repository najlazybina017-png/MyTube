const settingsBtn = document.getElementById("settingsBtn");
const playerEl = document.getElementById("player");

settingsBtn.onclick = () => {
  const theme = prompt("Тема (dark/light):", localStorage.getItem("theme") || "dark");
  if (theme) {
    localStorage.setItem("theme", theme);
    document.body.style.background = theme === "light" ? "#ffffff" : "#0f0f0f";
    document.body.style.color = theme === "light" ? "#000000" : "#ffffff";
  }
  const vol = prompt("Громкость (0-100):", playerEl.volume * 100);
  if (vol !== null) {
    playerEl.volume = Math.max(0, Math.min(1, Number(vol) / 100));
  }

};
