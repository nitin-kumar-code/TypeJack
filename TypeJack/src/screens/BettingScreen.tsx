import { useState } from "react";
import { playChip } from "../sounds/chips";

const CHIPS = [
  { value: 10,  color: "bg-gray-200 border-gray-300", text: "text-gray-800", glow: "rgba(200,200,200,0.4)" },
  { value: 50,  color: "bg-red-500 border-red-300", text: "text-white", glow: "rgba(239,68,68,0.5)"  },
  { value: 100, color: "bg-blue-500 border-blue-300", text: "text-white", glow: "rgba(59,130,246,0.5)" },
  { value: 500, color: "bg-purple-600 border-purple-400", text: "text-white", glow: "rgba(147,51,234,0.5)" },
];

export default function BettingScreen({ balance, onBet, }: {
  balance: number;
  onBet: (amount: number) => void;
}) {
  const [currentBet, setCurrentBet] = useState(0);

  const addChip = (value: number) => {
    if (currentBet + value > balance) return;
    setCurrentBet((b) => b + value);
  };

  const clear = () => setCurrentBet(0);

  const confirm = () => {
    if (currentBet > 0) onBet(currentBet);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center relative overflow-hidden bg-[#0a1f14]">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #fff 0px, #fff 1px, transparent 1px, transparent 6px)`
        }}
      />
      <div className="absolute w-125 h-125 bg-green-700 opacity-10 blur-[180px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm px-6 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-yellow-900" />
          <span className="text-[10px] tracking-[0.3em] text-yellow-700 uppercase">Place your bet</span>
          <div className="flex-1 h-px bg-yellow-900" />
        </div>

        <div className="text-center">
          <p className="text-[10px] tracking-[0.25em] text-gray-500 uppercase mb-1">Balance</p>
          <p className="text-4xl font-black text-white tracking-tight">
            <span className="text-yellow-500 text-2xl mr-1">◈</span>
            {balance.toLocaleString()}
          </p>
        </div>

        <div className="bg-white/5 border border-yellow-900/40 rounded-2xl px-6 py-5 text-center">
          <p className="text-[10px] tracking-[0.25em] text-yellow-700 uppercase mb-2">Current bet</p>
          <p className="text-4xl font-black text-yellow-400 tracking-tight">
            {currentBet > 0 ? currentBet.toLocaleString() : "—"}
          </p>
        </div>

        <div className="flex justify-center gap-4">
          {CHIPS.map(({ value, color, text, glow }) => (
            <button
              key={value}
              onClick={() => {
              playChip();
              addChip(value);
              }}
              disabled={currentBet + value > balance}
              className={`
                w-16 h-16 rounded-full border-2 ${color} ${text}
                font-black text-sm
                flex items-center justify-center
                hover:-translate-y-2 hover:scale-110
                active:scale-95
                transition-all duration-200
                disabled:opacity-20 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:scale-100
                relative
              `}
              style={{
                boxShadow: `0 4px 20px ${glow}`,
                outline: "2px solid rgba(255,255,255,0.15)",
                outlineOffset: "-5px",
              }}
            >
              {value}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={clear}
            className="flex-none px-5 py-3 rounded-full border border-white/10 
            text-gray-400 text-sm tracking-wider
            hover:border-white/25 hover:text-white
            transition-all duration-200"
          >
            Clear
          </button>
          <button
            onClick={confirm}
            disabled={currentBet === 0}
            className="flex-1 py-3 rounded-full bg-yellow-400 text-black
            font-bold text-sm tracking-[0.15em] uppercase
            hover:bg-yellow-300 hover:-translate-y-0.5
            hover:shadow-[0_8px_24px_rgba(234,179,8,0.35)]
            active:translate-y-0
            disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:translate-y-0
            transition-all duration-200"
          >
            Confirm Bet
          </button>
        </div>

      </div>
    </div>
  );
}