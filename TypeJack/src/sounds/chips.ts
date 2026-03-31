import { Howl } from "howler";

export const playChip = () => {
  new Howl({
    src: ["/sounds/chip.mp3"],
    volume: 0.2,
  }).play();
};