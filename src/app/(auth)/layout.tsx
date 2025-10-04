// eslint-disable-next-line import/no-relative-parent-imports
import "../reset.scss";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div id="authBg" />
      <div id="authPage">{children}</div>
    </>
  );
}
