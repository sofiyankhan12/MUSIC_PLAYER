import { state } from "./state.js";
import { tracks } from "./data.js";
import { updateProgress } from "./ui.js";

export function wireProgress() {
  const progressBar = document.getElementById("progressBar");
  progressBar.addEventListener("click", (e) => {
    const rect = progressBar.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    state.elapsed = Math.round(pct * tracks[state.currentIdx].duration);
    updateProgress();
  });
}

