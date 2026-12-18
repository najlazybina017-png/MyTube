const modal = document.getElementById("settingsModal");
const closeBtn = document.getElementById("closeSettings");
const themeSelect = document.getElementById("themeSelect");
const volSlider = document.getElementById("volSlider");

document.getElementById("settingsBtn").onclick = () => {
  modal.style.display = "flex";
};

closeBtn.onclick = () => {
  modal.style.display = "none";
};

themeSelect.onchange = () => {
  const t = themeSelect.value;
  document.body.style.background = t === "light" ? "#ffffff" : "#0f0f0f";
  document.body.style.color = t === "light" ? "#000000" : "#ffffff";
};

volSlider.oninput = () => {
  const v = Number(volSlider.value);
  document.getElementById("player").volume = v / 100;
};
