export type SeatPosition = "leftTop" | "leftBottom" | "rightTop";
export type UserNamePosition = "top" | "bottom";

export type Player = {
  _id: string;
  active: boolean;
  balance: number;
  connected: boolean;
  bet: number;
  name: string;
  isHost: boolean;
  joinedAt: string; // ISO date string
  seat: number;
  userId: {
    _id: string;
  };
};

export type Seat = {
  id: string;
  user: Player | null;
  bet: number | null;
  cards?: any;
  userNamePosition: UserNamePosition;
};
