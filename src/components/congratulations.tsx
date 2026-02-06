import React from "react";
import { RiRectangleFill } from "react-icons/ri";
import { IoIosStar, IoMdStar } from "react-icons/io";
import { IoEllipse, IoTriangle } from "react-icons/io5";
import { FaArrowRight, FaHeart, FaTrophy } from "react-icons/fa";
import { MdHomeFilled } from "react-icons/md";
import clsx from "clsx";

interface CongratulationsProps {
  show: boolean;
  onNextLevel: () => void;
  onBackToMenu: () => void;
  isLastLevel: boolean;
  currentLevel: string;
}

const Congratulations: React.FC<CongratulationsProps> = ({
  show,
  onNextLevel,
  onBackToMenu,
  isLastLevel,
  currentLevel,
}) => {
  if (!show) return null;

  return (
    <div className="min-h-screen relative bg-[#f6f8f6] flex items-center justify-center w-full">
      <div className="absolute bg-[#f4f425]/20 left-1/2 -translate-x-1/2 rounded-full scale-110 blur-3xl w-60 md:w-150 h-60" />

      <div className="relative flex flex-col gap-10 items-center">
        <div>
          <div className="text-center tracking-wider font-bold md:text-5xl">
            <span className="text-red-500">Y</span>
            <span className="text-orange-500">O</span>
            <span className="text-yellow-500">U</span>{" "}
            <span className="text-green-500">D</span>
            <span className="text-blue-500">I</span>
            <span className="text-purple-500">T</span>
            <span className="text-pink-500">!</span>
          </div>
          <p className="text-center font-semibold text-neutral-600">
            {isLastLevel
              ? "You completed all levels! You are amazing!"
              : "Great memory! You found all the matches."}
          </p>
        </div>

        <div className="relative">
          <FaTrophy className="w-48 h-48 text-yellow-400" />
          <div className="absolute left-1/2 -translate-x-1/2 top-14 opacity-80">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-black/80" />
              <div className="w-4 h-4 rounded-full bg-black/80" />
            </div>
            <div className="w-11 h-5 rounded-[50%] border-b-4 border-black/80" />
          </div>
        </div>

        <div className="flex items-center justify-between p-5 bg-white border-gray-200 rounded-3xl border-2 md:min-w-lg w-full">
          <div className="-space-y-1">
            <p className="text-xs tracking-wide font-bold text-neutral-500">
              LEVEL
            </p>
            <p className="text-xl font-bold">{currentLevel}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-2xl text-yellow-300">
              <IoMdStar />
              <IoMdStar />
              <IoMdStar />
            </div>
            <p className="text-center text-xs tracking-wide font-bold text-neutral-500">
              3 Stars!
            </p>
          </div>
          <div className="-space-y-1">
            <p className="text-end text-xs tracking-wide font-bold text-neutral-500">
              TIME
            </p>
            <p className="text-xl font-bold">02:30</p>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full md:min-w-lg">
          <button
            onClick={onBackToMenu}
            className={clsx(
              "bg-green-500 text-white md:py-4 py-3 rounded-full px-7 font-bold flex items-center justify-center gap-2 shadow-[2px_3px_1px_#000000] active:shadow-none active:scale-95 transition-all transform md:shrink shrink-0",
              isLastLevel ? "w-full" : "md:w-1/2",
            )}
          >
            <MdHomeFilled className="md:w-6 md:h-6 w-5 h-5" /> Home
          </button>

          {!isLastLevel && (
            <button
              onClick={onNextLevel}
              className="bg-blue-500 text-white md:py-4 py-3 rounded-full px-10 font-bold flex items-center justify-center gap-2 shadow-[2px_3px_1px_#000000] active:shadow-none active:scale-95 transition-all transform md:w-1/2 md:shrink shrink-0"
            >
              Next Level <FaArrowRight className="md:w-6 md:h-6 w-5 h-5" />
            </button>
          )}
        </div>
        <p className="text-neutral-500 text-xs">
          Tips: You can share your score with your friends!
        </p>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
        <div className="confetti">
          <RiRectangleFill className="text-emerald-200" />
        </div>
        <div
          className="confetti"
          style={{ left: "20%", animationDelay: "0.2s" }}
        >
          <IoIosStar className="text-yellow-300" />
        </div>
        <div
          className="confetti"
          style={{ left: "40%", animationDelay: "0.4s" }}
        >
          <IoTriangle className="text-pink-400" />
        </div>
        <div
          className="confetti"
          style={{ left: "60%", animationDelay: "0.6s" }}
        >
          <FaHeart className="text-purple-200" />
        </div>
        <div
          className="confetti"
          style={{ left: "80%", animationDelay: "0.8s" }}
        >
          <IoEllipse className="text-blue-300" />
        </div>
      </div>
    </div>
  );
};

export default Congratulations;
