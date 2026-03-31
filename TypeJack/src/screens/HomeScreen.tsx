import { Howler } from "howler";
import { playClick } from "../sounds/play";

type Props = {
  onPlay: () => void;
};

export default function HomeScreen({ onPlay }: Props) {
  const handlePlay = async () => {
    try {
      if (Howler.ctx?.state === "suspended") {
        await Howler.ctx.resume();
      }

      const audio = new Audio("/sounds/card.mp3");
      await audio.play();
      audio.pause();
      audio.currentTime = 0;

    } catch (err) {
      console.log("Audio unlock failed:", err);
    }

    playClick();
    onPlay();
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center relative overflow-hidden bg-[#0b1d14] text-white">

      <div className="absolute w-125 h-125 bg-green-500 opacity-20 blur-[200px] rounded-full"></div>

      <h1 className="text-6xl font-extrabold tracking-widest text-yellow-400 mb-10 z-10">
        TYPEJACK
      </h1>

      <p className="text-gray-300 mb-8 text-lg z-10">
        Play Blackjack. Win Big.
      </p>

      <button
        onClick={handlePlay}
        className="mt-4 relative px-12 py-4 rounded-full border border-yellow-500 text-yellow-400 
        text-sm font-medium tracking-[0.2em] uppercase overflow-hidden
        hover:-translate-y-1 hover:border-yellow-300 hover:text-yellow-300
        transition-all duration-300 group z-10"
      >
        <span
          className="absolute inset-0 -translate-x-full group-hover:translate-x-full
          bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent
          transition-transform duration-700 pointer-events-none z-0"
        />

        <span className="relative z-10">
          Play Now
        </span>
      </button>

    </div>
  );
}