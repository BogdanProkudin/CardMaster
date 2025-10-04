// import {
//   Dispatch,
//   SetStateAction,
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
// } from "react";

import { useEffect } from "react";

// eslint-disable-next-line import/no-relative-parent-imports, import/no-restricted-paths
import { sio } from "@/shared/api/socket/socket-client";

// // eslint-disable-next-line import/no-relative-parent-imports, import/no-restricted-paths
// import { getSocket } from "@/shared/api/socket/socket-client";
// // eslint-disable-next-line import/no-relative-parent-imports, import/no-restricted-paths
// import { upsertPlayers } from "@/shared/utils/upsert-players";

// // eslint-disable-next-line import/no-relative-parent-imports
// import type { Player } from "@/entities/seat/model/types";

// import type { Room, RoomWithPlayers } from "./types";

// export const useRoomSocket = (
//   roomId: string,
//   setRoomData: Dispatch<SetStateAction<Room>>,
//   setPlayersData: Dispatch<SetStateAction<Player[]>>
// ) => {
//   const socket = useMemo(() => getSocket(), []);
//   const joinedRef = useRef(false);

//   // --- stable handlers ---
//   const onConnect = useCallback(() => {
//     console.log("зашел в он коннект", socket.connected, joinedRef.current);

//     if (joinedRef.current) {
//       return;
//     }
//     console.log("отработал on connect");
//     socket.emit(
//       "room:join",
//       { roomId },
//       (ack?: { ok?: boolean; error?: string }) => {
//         if (!ack?.ok) {
//           console.warn("connection to socket is failed", ack?.error);
//           joinedRef.current = false;
//           return;
//         }
//         joinedRef.current = true;
//       }
//     );
//   }, []);

//   const onDisconnect = useCallback(() => {
//     joinedRef.current = false;
//   }, []);

//   const onPlayerJoined = useCallback(
//     (payload: { player: Player } | Player) => {
//       const newPlayer = (payload as any).player ?? payload;
//       console.log("player joined");
//       setPlayersData((prev) => upsertPlayers(prev, newPlayer));
//     },
//     [setPlayersData]
//   );

//   const onPlayerReconnected = useCallback(
//     (payload: { player: Player } | Player) => {
//       const reconnectedPlayer = (payload as any).player ?? payload;
//       console.log("player reconnected");
//       setPlayersData((prev) => upsertPlayers(prev, reconnectedPlayer));
//     },
//     [setPlayersData]
//   );

//   const onRoomSnapshot = useCallback(
//     (roomInfo: RoomWithPlayers) => {
//       console.log("room snapshot", roomInfo);
//       setRoomData(roomInfo.room);
//       setPlayersData(roomInfo.players);
//     },
//     [setRoomData, setPlayersData]
//   );

//   useEffect(() => {
//     console.log("use Effect");

//     socket.off("connect", onConnect);
//     socket.off("disconnect", onDisconnect);
//     socket.off("room:state", onRoomSnapshot);
//     socket.off("player:reconnected", onPlayerReconnected);
//     socket.off("player:joined", onPlayerJoined);

//     socket.on("connect", onConnect);
//     socket.on("disconnect", onDisconnect);
//     socket.on("room:state", onRoomSnapshot);
//     socket.on("player:reconnected", onPlayerReconnected);
//     socket.on("player:joined", onPlayerJoined);

//     return () => {
//       socket.off("connect", onConnect);
//       socket.off("disconnect", onDisconnect);
//       socket.off("room:state", onRoomSnapshot);
//       socket.off("player:reconnected", onPlayerReconnected);
//       socket.off("player:joined", onPlayerJoined);
//       onDisconnect();
//     };
//   }, [
//     socket,
//     onConnect,
//     onDisconnect,
//     onRoomSnapshot,
//     onPlayerReconnected,
//     onPlayerJoined,
//   ]);
// };

export const useRoomSocket = (roomId: string) => {
  const onJoinRoom = async (roomId: string) => {
    try {
      await sio.request("room:join", { roomId: roomId });
    } catch (err) {
      console.error("timeout или ошибка сокета", err);
    }
  };

  useEffect(() => {
    console.log("we are in useEFFECT");

    onJoinRoom(roomId);
  }, [roomId]);
};
