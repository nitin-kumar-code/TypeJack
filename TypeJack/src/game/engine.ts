import type { Card } from "./types";
import { calculateScore } from "./scoring";

export function drawCard(deck: Card[]): [Card, Card[]] {
  const [card, ...rest] = deck;
  return [card, rest];
}

export function playDealer(deck: Card[], hand: Card[]) {
  const currentHand = [...hand];
  let currentDeck = [...deck];

  while (calculateScore(currentHand) < 17) {
    const [card, newDeck] = drawCard(currentDeck);
    currentHand.push(card);
    currentDeck = newDeck;
  }

  return {
    hand: currentHand as Card[],
    deck: currentDeck,
  };
}