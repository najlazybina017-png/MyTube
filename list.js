const videoListEl = document.getElementById("videoList");
const playerEl = document.getElementById("player");
const nowPlayingEl = document.getElementById("nowPlaying");
const addBtn = document.getElementById("addBtn");

const fileInput = document.createElement("input");
fileInput.type = "file";
fileInput.accept = "video/*";
fileInput.multiple = true;
fileInput.style.display = "none";
document.body.appendChild(fileInput);

let videos = [];
let currentId = null;

const DB_NAME = "MyTubeDB";
const STORE = "videos";

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE, { keyPath: "id", autoIncrement: true });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function dbAdd(file) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).add({
      name: file.name,
      blob: file,
      views: Math.floor(Math.random() * 9000) + 100,
      likes: Math.floor(Math.random() * 500) + 10
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function dbAll() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function dbDelete(id) {
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(id);
    tx.oncomplete = () => resolve();
  });
}

addBtn.onclick = () => fileInput.click();

fileInput.onchange = async () => {
  for (const f of fileInput.files) {
    await dbAdd(f);
  }
  fileInput.value = "";
  await loadVideos();
};

async function loadVideos() {
  videos = await dbAll();
  renderList();
}

function makeThumb(video) {
  return new Promise((resolve) => {
    const v = document.createElement("video");
    v.preload = "metadata";
    v.muted = true;
    v.src = URL.createObjectURL(video.blob);
    v.onloadeddata = () => {
      v.currentTime = 0.1;
    };
    v.onseeked = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 320;
      canvas.height = 180;
      canvas.getContext("2d").drawImage(v, 0, 0, 320, 180);
      resolve(canvas.toDataURL("image/jpeg", 0.7));
      URL.revokeObjectURL(v.src);
    };
    v.onerror = () => resolve("");
  });
}

async function renderList() {
  videoListEl.innerHTML = "";
  if (videos.length === 0) {
    videoListEl.innerHTML = "<p style='color:#888;padding:10px;'>Пока нет видео. Нажми «+ Добавить»</p>";
    return;
  }
  for (const v of videos) {
    const thumb = await makeThumb(v);
    const card = document.createElement("div");
    card.className = "yt-card" + (v.id === currentId ? " active" : "");
    card.innerHTML = `
      <div class="yt-thumb" style="background-image:url('${thumb}')">
        <span class="yt-duration">▶</span>
      </div>
      <div class="yt-info">
        <div class="yt-title">${v.name}</div>
        <div class="yt-meta">
          <span class="yt-views">👁 ${v.views || 0} просмотров</span>
          <span class="yt-likes">👍 ${v.likes || 0}</span>
          <button class="del">🗑</button>
        </div>
      </div>
    `;
    card.querySelector(".yt-title").onclick = () => playVideo(v);
    card.querySelector(".yt-thumb").onclick = () => playVideo(v);
    card.querySelector(".yt-views").onclick = (e) => {
      e.stopPropagation();
      alert("Ага, фиг тебе! 😄");
    };
    card.querySelector(".yt-likes").onclick = (e) => {
      e.stopPropagation();
      alert("Ага, фиг тебе! 😄");
    };
    card.querySelector(".del").onclick = async (e) => {
      e.stopPropagation();
      await dbDelete(v.id);
      if (v.id === currentId) {
        playerEl.pause();
        playerEl.src = "";
        nowPlayingEl.textContent = "Видео не выбрано";
        currentId = null;
      }
      await loadVideos();
    };
    videoListEl.appendChild(card);
  }
}

let currentURL = null;
function playVideo(v) {
  if (currentURL) URL.revokeObjectURL(currentURL);
  currentURL = URL.createObjectURL(v.blob);
  playerEl.src = currentURL;
  currentId = v.id;
  nowPlayingEl.textContent = "▶ " + v.name;
  playerEl.play();
  renderList();
}

loadVideos();
