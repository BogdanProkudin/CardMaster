// eslint-disable-next-line import/no-relative-parent-imports
import { Player } from "@/entities/seat/model/types";

export type GameOptions = "classic" | "multiplayer";

export const HELP_TEXTS: Record<GameOptions, string> = {
  classic: "Play against the dealer",
  multiplayer: "Compete with other players",
};

export type MaxPlayersCount = 2 | 4 | 6 | 8;

export type RoomType = "PUBLIC" | "PRIVATE";

export type GameSettings = {
  selectedMode: GameOptions;
  maxPlayers: MaxPlayersCount;
  maxBet: number;
  minBet: number;
  startingBalance: number;
  roomType: RoomType;
};

export type RoomSettings = {
  maxPlayers: number;
  minBet: number;
  maxBet: number;
  dealerSoft17: "stand" | "hit"; // можно расширить
  decks: number;
  [key: string]: any; // если будут доп. настройки
};

export type Room = {
  _id: string;
  createdAt: string;
  updatedAt: string;
  mode: GameOptions;
  ownerId: string;
  roomType: RoomType;
  settings: RoomSettings;
  status: "waiting" | "active" | "finished" | string;
};

export type RoomWithPlayers = {
  room: Room;
  players: Player[];
};
