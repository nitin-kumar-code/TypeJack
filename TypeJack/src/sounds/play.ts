import { Howl } from "howler";

export const playClick = () => {
  new Howl({
    src: ["/sounds/play.mp3"],
    volume: 0.5,
  }).play();
};