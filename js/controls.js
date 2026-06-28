import { state } from "./state.js";
import { play, pause, loadTrack } from "./player.js";
import { tracks } from "./data.js";
import { updateProgress } from "./ui.js";

export function wireControls() {
  document.getElementById("playBtn").onclick = () =>
    state.isPlaying ? pause() : play();

  document.getElementById("prevBtn").onclick = () => {
    if (state.elapsed > 3) {
      state.elapsed = 0;
      updateProgress();
      return;
    }

    state.currentIdx = (state.currentIdx - 1 + tracks.length) % tracks.length;
    loadTrack(state.currentIdx);
    if (state.isPlaying) play();
  };

  document.getElementById("nextBtn").onclick = () => {
    const next = state.shuffled
      ? tracks
          .map((_, i) => i)
          .filter((i) => i !== state.currentIdx)[
            Math.floor(Math.random() * (tracks.length - 1))
          ]
      : (state.currentIdx + 1) % tracks.length;

    state.currentIdx = next;
    loadTrack(state.currentIdx);
    if (state.isPlaying) play();
  };

  document.getElementById("shuffleBtn").onclick = function () {
    state.shuffled = !state.shuffled;
    this.classList.toggle("active", state.shuffled);
  };

  document.getElementById("repeatBtn").onclick = function () {
    state.repeatMode = (state.repeatMode + 1) % 3;
    const icon = document.getElementById("repeatIcon");

    this.classList.toggle("active", state.repeatMode > 0);
    icon.className =
      state.repeatMode === 2 ? "ti ti-repeat-once" : "ti ti-repeat";
    this.title = ["Repeat off", "Repeat all", "Repeat one"][state.repeatMode];
  };
}

