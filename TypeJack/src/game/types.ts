export type Suit = "hearts" | "diamonds" | "clubs" | "spades";

export type Rank =
  | "A"
  | "2" | "3" | "4" | "5" | "6" | "7"
  | "8" | "9" | "10"
  | "J" | "Q" | "K";

export interface Card {
  suit: Suit;
  rank: Rank;
  value: number; 
}

export interface Player {
  hand: Card[];
  score: number;
}

export type RoundResult = "player" | "dealer" | "draw";

export type GameStatus =
  | "idle"
  | "playing"
  | "player-bust"
  | "dealer-bust"
  | "finished";