"use client";

import { useMemo, useState } from "react";

import styles from "./room-table.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { useAppSelector } from "@/shared/hook/redux/redux-hooks";
// eslint-disable-next-line import/no-relative-parent-imports
import { polarToXY } from "@/shared/utils/get-table-set-position";

// eslint-disable-next-line import/no-relative-parent-imports
import { useRoomSocket } from "@/entities/game/model/room-socket-listener";
// eslint-disable-next-line import/no-relative-parent-imports
import { RoomWithPlayers } from "@/entities/game/model/types";
// eslint-disable-next-line import/no-relative-parent-imports
import { DEFAULT_SEATS, SEAT_LAYOUT } from "@/entities/seat/model/constants";
// eslint-disable-next-line import/no-relative-parent-imports
import { Player } from "@/entities/seat/model/types";
// eslint-disable-next-line import/no-relative-parent-imports
import { SeatView } from "@/entities/seat/ui/seat-view";

type RoomTableProps = {
  roomInfo: RoomWithPlayers;
};

export const RoomTable = ({ roomInfo }: RoomTableProps) => {
  const [roomData, setRoomData] = useState(roomInfo.room);
  const [playersData, setPlayersData] = useState(roomInfo.players);

  const userId = useAppSelector((state) => state.auth.user?.id);
  const roomId = roomData._id ?? null;

  const you: Player | undefined = useMemo(() => {
    return playersData.find((player) => player.userId._id === userId);
  }, [playersData, userId]);
  const other: Player[] = useMemo(() => {
    return playersData.filter((player) => userId !== player.userId._id);
  }, [playersData, userId]);

  useRoomSocket(roomId);

  return (
    <div className={styles.scene}>
      <div className={styles.table}>
        <div className={styles.tableBg} />

        <div className={styles.anchor}>
          <div className={styles.cardContainer}>
            <div className={styles.card} />
            <div className={styles.card} />
          </div>

          {DEFAULT_SEATS.map((_, index) => {
            const { angle, radius } = SEAT_LAYOUT[index];
            const { x, y } = polarToXY(angle, radius);

            return (
              <SeatView
                seat={{
                  id: roomInfo.room._id,
                  user: other[index] ? other[index] : null,
                  bet: other[index] ? other[index].bet : null,
                  userNamePosition:
                    index === 0 || index === 2 ? "top" : "bottom",
                }}
                key={index}
                x={x}
                y={y}
              />
            );
          })}
        </div>
      </div>
      {you && (
        <div>
          Это показывается для каждого текущего юзера {you.name + "zxc"}
        </div>
      )}
    </div>
  );
};
