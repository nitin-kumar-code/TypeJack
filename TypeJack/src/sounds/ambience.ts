import { Howl } from "howler";

const ambience = new Howl({
  src: ["/sounds/casino.mp3"],
  loop: true,
  volume: 0.1,
});

export const startAmbience = () => {
  if (!ambience.playing()) {
    ambience.play();
    ambience.fade(0, 0.2, 1000); 
  }
};

export const stopAmbience = () => {
  ambience.fade(0.2, 0, 800);
  setTimeout(() => ambience.stop(), 800);
};