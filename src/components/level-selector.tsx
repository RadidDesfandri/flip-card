import React from "react";
import type { Level } from "../types/game-type";
import clsx from "clsx";
import { gamplayGuides } from "../data/game-data";
import { FaCheck, FaLock } from "react-icons/fa";

interface LevelSelectorProps {
  levels: Level[];
  completedLevels: number[];
  onSelectLevel: (level: Level) => void;
}

const LevelSelector: React.FC<LevelSelectorProps> = ({
  levels,
  completedLevels,
  onSelectLevel,
}) => {
  return (
    <div className="min-h-screen bg-[#f6f8f6]">
      <header className="w-full bg-[#fde047]  pt-12 pb-16 px-4 text-center rounded-b-[3rem] shadow-[0_4px_20px_rgba(0,0,0,0.05)] relative z-10">
        <div className="max-w-240 mx-auto">
          <h1 className="text-[#3d2e0f] text-4xl md:text-6xl font-black tracking-tight leading-tight">
            Flip Card Game
          </h1>
          <p className="text-[#5c4a1e] mt-3 font-medium text-lg">
            Pick a level and start matching!
          </p>
        </div>
      </header>

      <main className="grow flex flex-col items-center justify-start -mt-8 px-4 md:px-10 pb-20 z-50 relative">
        <div className="max-w-300 w-full flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {levels.map((level, index) => {
              const isCompleted = completedLevels.includes(level.id);
              // prettier-ignore
              const isLocked = index > 0 && !completedLevels.includes(levels[index - 1].id);

              return (
                <Card
                  key={level.id}
                  level={level}
                  isCompleted={isCompleted}
                  isLocked={isLocked}
                  onSelectLevel={onSelectLevel}
                />
              );
            })}
          </div>

          <div className="border border-gray-200/60 bg-white p-6 py-7 rounded-4xl shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
            <h3 className="text-2xl font-bold text-center">How to play</h3>
            <div className="mt-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
              {gamplayGuides.map((guide, index) => (
                <div
                  key={guide.instruction}
                  className={clsx(
                    "flex flex-col items-center gap-3 px-5",
                    index !== gamplayGuides.length - 1 &&
                      "md:border-r border-gray-400/60 md:border-b-0 border-b pb-6 md:pb-0",
                  )}
                >
                  <div className="p-4 rounded-full bg-[#2bee5b]/20">
                    <guide.icon className="w-8 h-8" />
                  </div>
                  <h1 className="font-bold">
                    {guide.step}. {guide.instruction}
                  </h1>
                  <p className="text-sm font-semibold text-gray-700 text-center">
                    {guide.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const Card = ({
  level,
  isCompleted,
  isLocked,
  onSelectLevel,
}: {
  level: Level;
  isCompleted: boolean;
  isLocked: boolean;
  onSelectLevel: (level: Level) => void;
}) => (
  <div
    onClick={() => !isLocked && onSelectLevel(level)}
    className={clsx(
      "group flex flex-col bg-white rounded-4xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-300 border border-transparent relative",
      isLocked
        ? "cursor-not-allowed opacity-90"
        : "hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] ",
    )}
  >
    {isLocked && (
      <div className="absolute top-0 left-0 right-0 bottom-0 bg-gray-500/10 text-white  flex items-center justify-center z-50">
        <FaLock className="h-16 w-16 text-[#fde047]" />
      </div>
    )}

    {isCompleted && (
      <div className="absolute -top-1 -right-1 bg-green-500 text-white rounded-xl w-14 h-14 flex items-center justify-center shadow-lg z-50">
        <FaCheck size={20}/>
      </div>
    )}

    <div
      className={clsx(
        "aspect-4/3 w-full flex items-center justify-center relative overflow-hidden",
        level.bgColor,
      )}
    >
      <div className="absolute w-40 h-40 bg-[#fbcfe8] rounded-full blur-2xl opacity-50" />
      <img
        alt="Colorful apple and banana cartoon illustration"
        className={clsx(
          "w-48 h-48 object-contain relative z-10 transition-transform duration-500",
          !isLocked && "group-hover:scale-110",
        )}
        data-alt="Colorful apple and banana cartoon illustration"
        src={level.imageUrl}
      />
    </div>
    <div className="p-6 flex flex-col grow items-center text-center gap-4">
      <div>
        <span className="inline-block px-3 py-1 bg-[#2bee5b]/20 text-[#0d1b11] rounded-full text-xs font-bold tracking-widest uppercase mb-2">
          Level 1
        </span>
        <h3 className="text-2xl font-black text-[#0d1b11]">{level.name}</h3>
        <p className="text-sm text-gray-500 mt-1">
          Easy • {level.cards.length} Pairs
        </p>
      </div>
      {!isLocked && (
        <button className="mt-auto w-full bg-[#2bee5b] hover:bg-[#22c54b] active:scale-95 text-[#0d1b11] font-bold py-3 px-6 rounded-full transition-all shadow-[2px_3px_1px_#000000] active:shadow-none">
          {isCompleted ? "Play Again" : "Start Game"}
        </button>
      )}
    </div>
  </div>
);

export default LevelSelector;
