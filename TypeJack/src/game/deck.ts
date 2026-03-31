import type { Card, Suit, Rank } from "./types";

const suits: Suit[] = ["hearts", "diamonds", "clubs", "spades"];
const ranks: Rank[] = [
  "A","2","3","4","5","6","7","8","9","10","J","Q","K"
];

export function createDeck(): Card[] {
  const deck: Card[] = [];

  for (const suit of suits) {
    for (const rank of ranks) {
      let value: number;

      if (rank === "A") value = 11;
      else if (["K", "Q", "J"].includes(rank)) value = 10;
      else value = Number(rank);

      deck.push({ suit, rank, value });
    }
  }

  return deck;
}