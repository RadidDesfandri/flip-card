import type { Level } from "../types/game-type";
import { MdBookmarks, MdTouchApp } from "react-icons/md";
import { FaTrophy } from "react-icons/fa";

const gameLevels: Level[] = [
  {
    id: 1,
    name: "Fruits",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDJ9Z_-fM-OKqDiFaxCWcpuLu155Q8kHOn5uOFTWGHRmCdaK6sWVYpmfBU4-LJLnOrrsgz-YMU4Bc_2UTHKdL7ysDaSvf7hDRPLMoC3B3sI-mV_5UG2shbDog4SnSjb6X8N7TzAax6syAx8hZJxdjeLoJl8CwVCE2CqjQzlXd8AUqoml9efyCqfEoqxDa5ELyda_amoGvSxgCLfM9rNxDxOQyGm7umVdfYPDS7puMmjAlNHsYGWaBxQSHJYVtQDAux9JdAiPMTnBlE",
    bgColor: "bg-[#fdf2f8]",
    cards: [
      {
        id: 1,
        image: "🍌",
        word: "Banana",
        audio: "banana",
      },
      {
        id: 2,
        image: "🍎",
        word: "Apple",
        audio: "apple",
      },
      {
        id: 3,
        image: "🍊",
        word: "Orange",
        audio: "orange",
      },
      {
        id: 4,
        image: "🍇",
        word: "Grapes",
        audio: "grapes",
      },
      {
        id: 5,
        image: "🍓",
        word: "Strawberry",
        audio: "strawberry",
      },
      {
        id: 6,
        image: "🍉",
        word: "Watermelon",
        audio: "watermelon",
      },
    ],
  },
  {
    id: 2,
    name: "Animals",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7EKfNU2b3mr1dSR5O-KDPutuYteH8okDMaLyPJ-hklATy7YurS24A1XM1oiyb3P4Iw_XD-meaAkzSCqNLJd37q7Ohi2KQ2_Y33l8nJTwmgwJbDQQaaUamIhA84fgHwe_nVwanYjSq9UAQJHr9QIWPq4QqESHPl1KfPonxYv28TL_RYtngP6wjong10Sptz_cyH6pBeldS8IerIQu-bOnVZ8m1h2kFxh_qopgB0c_oT5M18Tn91uoUMDKT7-37e2b1gszbqm_Tr5c",
    bgColor: "bg-[#fff7ed]",
    cards: [
      {
        id: 7,
        image: "🐶",
        word: "Dog",
        audio: "dog",
      },
      {
        id: 8,
        image: "🐱",
        word: "Cat",
        audio: "cat",
      },
      {
        id: 9,
        image: "🐘",
        word: "Elephant",
        audio: "elephant",
      },
      {
        id: 10,
        image: "🦁",
        word: "Lion",
        audio: "lion",
      },
      {
        id: 11,
        image: "🐵",
        word: "Monkey",
        audio: "monkey",
      },
      {
        id: 12,
        image: "🐼",
        word: "Panda",
        audio: "panda",
      },
    ],
  },
  {
    id: 3,
    name: "Colors",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCMCndeLCffPoAjqMk1WOqE9IN5MAMgBECd3KpkV49ZG41B3upngxI9mqy0aFPztcvUNGuMAm7c_N-nznwWVz7EIsGaiJJjXdu-M37bHQgA7HoL6p1v0_EfisO9jtAYFRok03q0iCKL0sn4_lRu7VfpACilzexx0X4LP03IqmBEUfUqaZ-56UHABJLoZsPfk-KWQCHLZdjElULTxo7R0K_OyiTMlkFJeUUdRdMs-GO4opwGOCoyXxeQ0vo5PyWDuk0-fSTpQcSh7xI",
    bgColor: "bg-[#eff6ff]",
    cards: [
      {
        id: 13,
        image: "🔴",
        word: "Red",
        audio: "red",
      },
      {
        id: 14,
        image: "🔵",
        word: "Blue",
        audio: "blue",
      },
      {
        id: 15,
        image: "🟢",
        word: "Green",
        audio: "green",
      },
      {
        id: 16,
        image: "🟡",
        word: "Yellow",
        audio: "yellow",
      },
      {
        id: 17,
        image: "🟠",
        word: "Orange",
        audio: "orange",
      },
      {
        id: 18,
        image: "🟣",
        word: "Purple",
        audio: "purple",
      },
    ],
  },
];

const gamplayGuides = [
  {
    step: 1,
    instruction: "Pick a card",
    description: "Click on a card with a picture first.",
    icon: MdTouchApp,
  },
  {
    step: 2,
    instruction: "Find its match",
    description: "Remember what you saw and find the pair.",
    icon: MdBookmarks,
  },
  {
    step: 3,
    instruction: "Win the game!",
    description: "Match all pairs to complete the level.",
    icon: FaTrophy,
  },
];

export { gameLevels, gamplayGuides };
