interface CardItem {
  id: number;
  image: string;
  word: string;
  audio: string;
}

interface Level {
  id: number;
  name: string;
  imageUrl: string;
  bgColor: string;
  cards: CardItem[];
}

export type { CardItem, Level };
