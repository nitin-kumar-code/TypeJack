import type { GameResult } from "../types";

type Props = {
  result: GameResult;
  balance: number;
  onRestart: () => void;
};

export default function ResultScreen({ result, balance, onRestart }: Props) {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-6">

      <h2 className="text-4xl font-bold text-yellow-400 glow">
        {result.toUpperCase()}
      </h2>

      <p className="text-xl">Balance: {balance}</p>

      <button
        onClick={onRestart}
        className="px-8 py-3 bg-yellow-400 text-black rounded-xl font-semibold hover:scale-105"
      >
        Play Again
      </button>

    </div>
  );
}