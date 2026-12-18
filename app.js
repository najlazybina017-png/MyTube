const player = document.getElementById("player");
const addBtn = document.getElementById("addBtn");
const fileInput = document.createElement("input");
fileInput.type = "file";
fileInput.accept = "video/*";
addBtn.onclick = () => fileInput.click();
fileInput.onchange = () => {
const file = fileInput.files[0];
if (!file) return;
const url = URL.createObjectURL(file);
player.src = url;
document.getElementById("nowPlaying").textContent = "▶ " + file.name;
player.play();
};
