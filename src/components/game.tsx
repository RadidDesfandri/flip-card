import React, { useEffect, useState } from "react";
import { MdHomeFilled } from "react-icons/md";
import { shuffleArray } from "../lib/utils";
import type { CardItem, Level } from "../types/game-type";
import Card from "./card";

interface GameProps {
  level: Level;
  onComplete: () => void;
  onBack: () => void;
}

interface GameCard extends CardItem {
  uniqueId: string;
  pairType: "image" | "text";
}

const Game: React.FC<GameProps> = ({ level, onComplete, onBack }) => {
  const [gameCards, setGameCards] = useState<GameCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [canFlip, setCanFlip] = useState(true);

  useEffect(() => {
    const cards: GameCard[] = [];

    level.cards.forEach((card) => {
      cards.push({
        ...card,
        uniqueId: `${card.id}-image`,
        pairType: "image",
      });
      cards.push({
        ...card,
        uniqueId: `${card.id}-text`,
        pairType: "text",
      });
    });

    setGameCards(shuffleArray(cards));
    setFlippedCards([]);
    setMatchedPairs([]);
  }, [level]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      setCanFlip(false);

      const [firstId, secondId] = flippedCards;
      const firstCard = gameCards.find((c) => c.uniqueId === firstId);
      const secondCard = gameCards.find((c) => c.uniqueId === secondId);

      if (
        firstCard &&
        secondCard &&
        firstCard.id === secondCard.id &&
        firstCard.pairType === "image" &&
        secondCard.pairType === "text"
      ) {
        setTimeout(() => {
          setMatchedPairs((prev) => [...prev, firstCard.id]);
          setFlippedCards([]);
          setCanFlip(true);
        }, 1000);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
          setCanFlip(true);
        }, 1000);
      }
    }
  }, [flippedCards, gameCards]);

  useEffect(() => {
    if (matchedPairs.length === level.cards.length && matchedPairs.length > 0) {
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  }, [matchedPairs, level.cards.length, onComplete]);

  const handleCardClick = (uniqueId: string) => {
    if (!canFlip) return;
    if (flippedCards.includes(uniqueId)) return;
    if (flippedCards.length >= 2) return;

    const card = gameCards.find((c) => c.uniqueId === uniqueId);
    if (!card) return;

    if (flippedCards.length === 0 && card.pairType !== "image") {
      return;
    }

    setFlippedCards((prev) => [...prev, uniqueId]);
  };

  return (
    <div className="min-h-screen bg-[#f6f8f6] py-6">
      <header className="max-w-7xl mx-auto flex justify-between items-center px-5">
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-bold py-2 px-4 text-sm md:text-base md:px-6 rounded-full border-3 shadow-[2px_3px_1px_#000000] active:shadow-none active:scale-95 transition-all transform"
        >
          <MdHomeFilled className="md:w-6 md:h-6 w-5 h-5" />
          Home
        </button>

        <p className="font-bold md:text-4xl text-2xl hidden md:block">
          Level: <span className="text-[#fde047]">{level.name}</span>
        </p>

        <div>
          <div className="flex justify-between font-bold md:mb-2">
            <p>Pairs Found</p>
            <p>
              {matchedPairs.length}/{level.cards.length}
            </p>
          </div>

          <div className="border-3 rounded-full min-w-40 md:min-w-56 h-5 overflow-hidden">
            <div
              className="bg-[#fde047] h-full rounded-full transition-all duration-500"
              style={{
                width: `${(matchedPairs.length / level.cards.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-3 md:grid-cols-4 gap-3 md:gap-4 max-w-6xl mx-auto mt-8 md:mt-10 px-5">
        {gameCards.map((card) => (
          <Card
            key={card.uniqueId}
            card={card}
            isFlipped={
              flippedCards.includes(card.uniqueId) ||
              matchedPairs.includes(card.id)
            }
            isMatched={matchedPairs.includes(card.id)}
            showImage={card.pairType === "image"}
            onClick={() => handleCardClick(card.uniqueId)}
          />
        ))}
      </div>
    </div>
  );
};

export default Game;
