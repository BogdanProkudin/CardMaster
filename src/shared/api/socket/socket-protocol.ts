// eslint-disable-next-line import/no-relative-parent-imports
import { IOShape } from "@/shared/services/ws-service";

// eslint-disable-next-line import/no-relative-parent-imports
import { RoomWithPlayers } from "@/entities/game/model/types";
// eslint-disable-next-line import/no-relative-parent-imports
import { Player } from "@/entities/seat/model/types";

export interface AppIO extends IOShape {
  stream: {
    "player:joined": { player: Player };
    "player:reconnected": { player: Player };
    "room:state": RoomWithPlayers;
  };
  rpc: {
    "room:join": {
      req: { roomId: string };
      res: { ok: boolean; error?: string };
    };
    "room:get": { req: { roomId: string }; res: RoomWithPlayers };
  };
}
