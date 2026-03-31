import type { Card } from "./types";

export function calculateScore(hand: Card[]): number {
  let total = hand.reduce((sum, card) => sum + card.value, 0);

  let aceCount = hand.filter((c) => c.rank === "A").length;

  while (total > 21 && aceCount > 0) {
    total -= 10;
    aceCount--;
  }

  return total;
}