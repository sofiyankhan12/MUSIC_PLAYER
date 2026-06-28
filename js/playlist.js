import { state } from "./state.js";
import { tracks, fmtTime } from "./data.js";
import { loadTrack } from "./player.js";
import { play } from "./player.js";

export function renderPlaylist() {
  const list = document.getElementById("trackList");
  document.getElementById("plCount").textContent = tracks.length + " tracks";

  list.innerHTML = tracks
    .map(
      (t, i) => `
    <div class="track-item${i === state.currentIdx ? " active" : ""}" data-idx="${i}" role="button" tabindex="0" aria-label="Play ${t.title}">
      <div class="track-num${i === state.currentIdx ? " playing" : ""}">
        ${i === state.currentIdx
          ? '<i class="ti ti-music" aria-hidden="true"></i>'
          : i + 1}
      </div>
      <span style="font-size:20px;line-height:1">${t.emoji}</span>
      <div class="track-details">
        <div class="track-name">${t.title}</div>
        <div class="track-meta">${t.artist} · ${t.album}</div>
      </div>
      <div class="track-dur">${fmtTime(t.duration)}</div>
    </div>
  `
    )
    .join("");

  list.querySelectorAll(".track-item").forEach((el) => {
    const handler = () => {
      const idx = +el.dataset.idx;
      state.currentIdx = idx;
      loadTrack(state.currentIdx);
      play();
    };

    el.addEventListener("click", handler);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handler();
      }
    });
  });
}


