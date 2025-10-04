/* eslint-disable import/no-relative-parent-imports */

import "../reset.scss";
import "../critical.scss";

import { Header } from "@/widget/header";

export default async function GameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
