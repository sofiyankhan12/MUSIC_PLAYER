import { state } from "./state.js";

export function wireVolume() {
  const volSlider = document.getElementById("volSlider");
  const volLabel = document.getElementById("volLabel");
  const volIcon = document.getElementById("volIcon");

  volSlider.oninput = function () {
    state.volume = +this.value;
    volLabel.textContent = state.volume + "%";

    volIcon.className =
      state.volume === 0 ?
        "ti ti-volume-off" :
        state.volume < 50 ?
          "ti ti-volume-2" :
          "ti ti-volume";
  };
}

