import { state } from "./state.js";
import { tracks, fmtTime } from "./data.js";

export function updateProgress() {
  const t = tracks[state.currentIdx];
  const pct = t.duration > 0 ? (state.elapsed / t.duration) * 100 : 0;
  document.getElementById("progressFill").style.width = pct.toFixed(2) + "%";
  document.getElementById("progressThumb").style.left = pct.toFixed(2) + "%";
  document.getElementById("curTime").textContent = fmtTime(state.elapsed);
}

export function setPlayIcon(isPlaying) {
  const playIcon = document.getElementById("playIcon");
  const playBtn = document.getElementById("playBtn");

  if (isPlaying) {
    playIcon.className = "ti ti-player-pause";
    playBtn.setAttribute("aria-label", "Pause");
  } else {
    playIcon.className = "ti ti-player-play";
    playBtn.setAttribute("aria-label", "Play");
  }
}

export function loadTrackUI(idx) {
  const t = tracks[idx];
  document.getElementById("songTitle").textContent = t.title;
  document.getElementById("songArtist").textContent = t.artist;
  document.getElementById("songAlbum").textContent = t.album;
  document.getElementById("artEmoji").textContent = t.emoji;
  document.getElementById("albumArt").style.background = t.color + "22";
  document.getElementById("durTime").textContent = fmtTime(t.duration);
  state.elapsed = 0;
  updateProgress();
}

