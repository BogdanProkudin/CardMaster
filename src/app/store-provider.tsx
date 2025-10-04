"use client";
import { useRef } from "react";
import { Provider } from "react-redux";

// eslint-disable-next-line import/no-relative-parent-imports, import/no-restricted-paths
import { AppStore, makeStore } from "@/shared/api/store/store";

// eslint-disable-next-line import/no-relative-parent-imports, import/no-restricted-paths
import { setUser } from "@/entities/user/model/auth.slice";
// eslint-disable-next-line import/no-relative-parent-imports, import/no-restricted-paths
import { User } from "@/entities/user/model/types";

export default function StoreProvider({
  children,
  initialUser,
}: {
  children: React.ReactNode;
  initialUser?: User | null;
}) {
  const storeRef = useRef<AppStore>(undefined);
  if (!storeRef.current) {
    storeRef.current = makeStore();
    storeRef.current.dispatch(setUser(initialUser ?? null));
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
