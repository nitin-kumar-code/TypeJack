import { Howl } from "howler";

const winSound = new Howl({
  src: ["/sounds/win.mp3"],
  volume: 0.7,
});

const loseSound = new Howl({
  src: ["/sounds/lose.mp3"],
  volume: 0.55,
});

export const playWin = () => {
  winSound.play();
};

export const playLose = () => {
  loseSound.play();
};