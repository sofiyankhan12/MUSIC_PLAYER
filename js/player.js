import { state } from "./state.js";
import { tracks } from "./data.js";
import { loadTrackUI, setPlayIcon, updateProgress } from "./ui.js";
import { renderPlaylist } from "./playlist.js";

export function loadTrack(idx) {
  loadTrackUI(idx);
  renderPlaylist();
}

export function play() {
  state.isPlaying = true;
  setPlayIcon(true);

  if (state.timer) clearInterval(state.timer);

  state.timer = setInterval(() => {
    state.elapsed++;
    if (state.elapsed >= tracks[state.currentIdx].duration) {
      clearInterval(state.timer);
      state.timer = null;
      autoNext();
    } else {
      updateProgress();
    }
  }, 1000);
}

export function pause() {
  state.isPlaying = false;
  setPlayIcon(false);
  if (state.timer) clearInterval(state.timer);
  state.timer = null;
}

export function autoNext() {
  if (state.repeatMode === 2) {
    state.elapsed = 0;
    play();
    return;
  }

  let next;
  if (state.shuffled) {
    const pool = tracks.map((_, i) => i).filter((i) => i !== state.currentIdx);
    next = pool[Math.floor(Math.random() * pool.length)];
  } else {
    next = (state.currentIdx + 1) % tracks.length;
  }

  if (next === 0 && state.repeatMode === 0 && state.currentIdx === tracks.length - 1) {
    pause();
    state.elapsed = 0;
    updateProgress();
    return;
  }

  state.currentIdx = next;
  loadTrack(state.currentIdx);
  play();
}

