import { useState, type SetStateAction } from "react";
import type { Screen, GameResult } from "../types/index.ts";

import HomeScreen from "../screens/HomeScreen";
import BettingScreen from "../screens/BettingScreen";
import GameScreen from "../screens/GameScreen";
import ResultScreen from "../screens/ResultScreen";

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [balance, setBalance] = useState(1000);
  const [bet, setBet] = useState(0);
  const [result, setResult] = useState<GameResult>("draw");

  return (
    <>
      {screen === "home" && (
        <HomeScreen onPlay={() => setScreen("betting")} />
      )}

      {screen === "betting" && (
        <BettingScreen
          balance={balance}
          onBet={(amount: SetStateAction<number>) => {
            setBet(amount);
            setScreen("game");
          }}
        />
      )}

      {screen === "game" && (
        <GameScreen
          bet={bet}
          onGameEnd={(res: GameResult) => {
            setResult(res);

            if (res === "win") setBalance((b) => b + bet);
            else if (res === "lose") setBalance((b) => b - bet);

            setScreen("result");
          }}
        />
      )}

      {screen === "result" && (
        <ResultScreen
          result={result}
          balance={balance}
          onRestart={() => setScreen("betting")}
        />
      )}
    </>
  );
}

export default App;