import { useEffect, useState } from "react";
import type { Card } from "../game/types";
import type { GameResult } from "../types";
import { motion } from "framer-motion";

import { createDeck } from "../game/deck";
import { shuffle } from "../utils/shuffle";
import { drawCard, playDealer } from "../game/engine";
import { calculateScore } from "../game/scoring";
import { startAmbience } from "../sounds/ambience";
import { stopAmbience } from "../sounds/ambience";
import { playWin } from "../sounds/result";
import { playLose } from "../sounds/result";

type Props = {
  bet: number;
  onGameEnd: (result: GameResult) => void;
};

export default function GameScreen({ bet, onGameEnd }: Props) {
  const [deck, setDeck] = useState<Card[]>([]);
  const [playerHand, setPlayerHand] = useState<Card[]>([]);
  const [dealerHand, setDealerHand] = useState<Card[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [isDealing, setIsDealing] = useState(true);

  useEffect(() => {
  startAmbience();
  }, []);

  useEffect(() => {
  let d = shuffle(createDeck());

  const player: Card[] = [];
  const dealer: Card[] = [];

  let card;

  setTimeout(() => {
    [card, d] = drawCard(d);
    player.push(card);
    setPlayerHand([...player]);
  }, 300);

  setTimeout(() => {
    [card, d] = drawCard(d);
    dealer.push(card);
    setDealerHand([...dealer]);
  }, 600);

  setTimeout(() => {
    [card, d] = drawCard(d);
    player.push(card);
    setPlayerHand([...player]);
  }, 900);

  setTimeout(() => {
    [card, d] = drawCard(d);
    dealer.push(card);
    setDealerHand([...dealer]);
    setDeck(d);
    setIsDealing(false);
  }, 1200);

  }, []);

  const handleHit = () => {
    if (gameOver) return;

    let d = [...deck];
    const hand = [...playerHand];

    let card;
    [card, d] = drawCard(d);
    hand.push(card);

    setDeck(d);
    setPlayerHand(hand);

    const score = calculateScore(hand);

    if (score > 21) {
      setGameOver(true);
      onGameEnd("lose");
    }
  };

  
  const handleStand = () => {
    if (gameOver) return;

    const { hand: finalDealer, deck: newDeck } = playDealer(deck, dealerHand);

    setDealerHand(finalDealer);
    setDeck(newDeck);

    const playerScore = calculateScore(playerHand);
    const dealerScore = calculateScore(finalDealer);

    setGameOver(true);
    let result: GameResult;

    if (dealerScore > 21 || playerScore > dealerScore) {
      result = "win";
    } else if (playerScore < dealerScore) {
      result = "lose";
    } else {
      result = "draw";
    }

    setTimeout(() => {
    stopAmbience();

    if (result === "win") playWin();
      else if (result === "lose") playLose();
      onGameEnd(result);
    }, 1600);
  };

  const suitSymbols: Record<string, string> = {
  hearts: "♥",
  diamonds: "♦",
  clubs: "♣",
  spades: "♠",
};

const renderCard = (card: Card, hidden = false, index = 0) => {
  const isRed = card.suit === "hearts" || card.suit === "diamonds";

  return (
    <motion.div
  key={index}
  initial={{ x: -200, y: -120, opacity: 0, rotate: -15 }}
  animate={{ x: index * 12, y: 0, opacity: 1, rotate: 0 }}
  transition={{
    delay: index * 0.15,
    type: "spring",
    stiffness: 120,
  }}
  className="relative w-16 h-24"
> 
      {hidden ? (
        <div className="w-full h-full rounded-lg bg-gradient-to-br from-blue-800 to-blue-600 border border-white/20" />
      ) : (
        <div className="w-full h-full rounded-lg bg-white shadow-lg p-2 flex flex-col justify-between">

          <div className={`text-xs font-bold ${isRed ? "text-red-500" : "text-black"}`}>
            {card.rank} {suitSymbols[card.suit]}
          </div>

          <div className={`text-xl text-center ${isRed ? "text-red-500" : "text-black"}`}>
            {suitSymbols[card.suit]}
          </div>

          <div
            className={`text-xs font-bold rotate-180 self-end ${
              isRed ? "text-red-500" : "text-black"
            }`}
          >
            {card.rank} {suitSymbols[card.suit]}
          </div>

        </div>
      )}
    </motion.div>
  );
};

         
  const playerScore = calculateScore(playerHand);
  const dealerScore = calculateScore(dealerHand);

  return (
    <div className="h-screen flex flex-col items-center justify-between py-10">
      <div className="text-center">
      <h3 className="text-xl mb-2">
      Dealer ({gameOver ? dealerScore : "?"})
      </h3>

    <div className="flex justify-center relative">
      {dealerHand.map((card, i) =>
      renderCard(card, i === 1 && !gameOver, i)
      )}
      </div>
    </div>

      <div className="text-center">
        <p className="text-yellow-400 text-lg">Bet: {bet}</p>
      </div>

      <div className="text-center">
        <h3 className="text-xl mb-2">You ({playerScore})</h3>

      <div className="flex justify-center relative">
        {playerHand.map((card, i) =>
        renderCard(card, false, i)
        )}
        </div>
      </div>

      {!gameOver && (
        <div className="flex gap-6">
          <button
            onClick={handleHit}
            disabled={isDealing}
            className="px-6 py-3 bg-blue-500 rounded-xl hover:scale-105 disabled:opacity-50"
          > Hit
          </button>

          <button
            onClick={handleStand}
            disabled={isDealing}
            className="px-6 py-3 bg-red-500 rounded-xl hover:scale-105 disabled:opacity-50"
          >
            Stand
          </button>
        </div>
      )}
    </div>
  );
}