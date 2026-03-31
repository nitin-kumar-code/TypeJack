export type Screen = "home" | "betting" | "game" | "result";

export interface Bank {
  balance: number;
}

export interface Bet {
  amount: number;
}

export type GameResult = "win" | "lose" | "draw";

export type ApiResponse<T> = {
  data: T;
  error?: string;
};

export type Nullable<T> = T | null;

export type LoadingState = "idle" | "loading" | "success" | "error";
