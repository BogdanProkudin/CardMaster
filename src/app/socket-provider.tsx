"use client";

import { createContext, useContext, useEffect } from "react";

// eslint-disable-next-line import/no-relative-parent-imports, import/no-restricted-paths
import { sio } from "@/shared/api/socket/socket-client";

const SocketContext = createContext(sio);

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    sio.start();

    const offStatus = sio.onStatus((st) => {
      console.log("[SOCKET STATUS]", st);
    });

    return () => {
      offStatus();
      sio.stop();
    };
  }, []);

  return (
    <SocketContext.Provider value={sio}>{children}</SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);
