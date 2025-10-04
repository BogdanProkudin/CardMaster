// eslint-disable-next-line import/no-relative-parent-imports, import/no-restricted-paths
import { getRoomData } from "@/entities/seat/model/get-room.server";

// eslint-disable-next-line import/no-relative-parent-imports
import { SocketProvider } from "@/app/socket-provider";

// eslint-disable-next-line import/no-relative-parent-imports
import { RoomTable } from "@/widget/room-table/room-table";

type RoomPageProps = {
  params: { id: string };
};

const RoomPage = async ({ params }: RoomPageProps) => {
  const awaitedParams = await params;
  const roomData = await getRoomData(awaitedParams.id);
  console.log("roomdata");

  return (
    <section className="container">
      <SocketProvider>
        <RoomTable roomInfo={roomData} />
      </SocketProvider>
    </section>
  );
};

export default RoomPage;
