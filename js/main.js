import { state } from "./state.js";
import { loadTrack } from "./player.js";
import { wireControls } from "./controls.js";
import { wireProgress } from "./progress.js";
import { wireVolume } from "./volume.js";
import { renderPlaylist } from "./playlist.js";

wireControls();
wireProgress();
wireVolume();

loadTrack(0);
renderPlaylist();
state.isPlaying = false;


