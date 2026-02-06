import clsx from "clsx";
import React from "react";
import { MdQuestionMark } from "react-icons/md";
import { playAudio } from "../lib/utils";
import type { CardItem } from "../types/game-type";

interface CardProps {
  card: CardItem;
  isFlipped: boolean;
  isMatched: boolean;
  showImage: boolean;
  onClick: () => void;
}

const Card: React.FC<CardProps> = ({
  card,
  isFlipped,
  isMatched,
  showImage,
  onClick,
}) => {
  const handleClick = () => {
    if (isMatched || isFlipped) return;

    playAudio(card.word);
    onClick();
  };

  return (
    <div
      onClick={handleClick}
      className={clsx(
        "flip-card w-full h-40 md:h-44",
        isMatched ? "opacity-50 cursor-default" : "cursor-pointer",
      )}
    >
      <div className={clsx("flip-card-inner", isFlipped && "flipped")}>
        <div className="flip-card-front border-3 bg-[#fde047] flex items-center justify-center shadow-[2px_3px_1px_#000000]">
          <div className="bg-white p-2 text-[#fde047] rounded-full">
            <MdQuestionMark className="text-4xl" />
          </div>
        </div>

        <div className="flip-card-back bg-white flex items-center justify-center border-3 shadow-[2px_3px_1px_#000000]">
          {showImage ? (
            <div className="flex flex-col items-center justify-center gap-2">
              <span className="md:text-7xl text-5xl">{card.image}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2">
              <span className="text-lg md:text-3xl font-bold text-neutral-900">
                {card.word}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Card;
