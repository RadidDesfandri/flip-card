import { useState } from "react";
import Congratulations from "./components/congratulations";
import Game from "./components/game";
import LevelSelector from "./components/level-selector";
import { gameLevels } from "./data/game-data";
import "./index.css";
import type { Level } from "./types/game-type";

type GameState = "menu" | "playing" | "completed";

function App() {
  const [gameState, setGameState] = useState<GameState>("menu");
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);

  const handleSelectLevel = (level: Level) => {
    setCurrentLevel(level);
    setGameState("playing");
  };

  const handleLevelComplete = () => {
    if (currentLevel) {
      if (!completedLevels.includes(currentLevel.id)) {
        setCompletedLevels((prev) => [...prev, currentLevel.id]);
      }
      setGameState("completed");
    }
  };

  const handleNextLevel = () => {
    if (currentLevel) {
      const currentIndex = gameLevels.findIndex(
        (l) => l.id === currentLevel.id,
      );
      if (currentIndex < gameLevels.length - 1) {
        const nextLevel = gameLevels[currentIndex + 1];
        setCurrentLevel(nextLevel);
        setGameState("playing");
      } else {
        setGameState("menu");
      }
    }
  };

  const handleBackToMenu = () => {
    setCurrentLevel(null);
    setGameState("menu");
  };

  const isLastLevel = currentLevel?.id === gameLevels[gameLevels.length - 1].id;

  return (
    <div className="App">
      {gameState === "menu" && (
        <LevelSelector
          levels={gameLevels}
          completedLevels={completedLevels}
          onSelectLevel={handleSelectLevel}
        />
      )}

      {gameState === "playing" && currentLevel && (
        <Game
          level={currentLevel}
          onComplete={handleLevelComplete}
          onBack={handleBackToMenu}
        />
      )}

      <Congratulations
        show={gameState === "completed"}
        onNextLevel={handleNextLevel}
        onBackToMenu={handleBackToMenu}
        isLastLevel={isLastLevel}
        currentLevel={currentLevel?.name || ""}
      />
    </div>
  );
}

export default App;
