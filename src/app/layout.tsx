import { Fredoka } from "next/font/google";

import "./reset.scss";
import "./critical.scss";

// eslint-disable-next-line import/no-relative-parent-imports, import/no-restricted-paths
import { getUserFromMiddlewareHeader } from "@/entities/user/model/get-user.server";

import StoreProvider from "./store-provider";

const fredoka = Fredoka({ subsets: ["latin"] });

export default async function GameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserFromMiddlewareHeader();
  console.log("users", user);

  return (
    <html className={fredoka.className} lang="en">
      <head>
        <link href="/background.webp" rel="preload" as="image" />
      </head>
      <body>
        <StoreProvider initialUser={user}>
          <div id="bg" />
          <div id="app">{<>{children}</>}</div>
        </StoreProvider>
      </body>
    </html>
  );
}
