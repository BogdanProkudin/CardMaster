// jest.setup.ts
import "@testing-library/jest-dom";

// Пример мока next/link без JSX:
import * as React from "react";

jest.mock("next/link", () => {
  return {
    __esModule: true,
    default: React.forwardRef(
      (
        {
          href,
          children,
          ...props
        }: {
          href: string;
          children: React.ReactNode;
        } & React.AnchorHTMLAttributes<HTMLAnchorElement>,
        ref: React.Ref<HTMLAnchorElement>
      ) => React.createElement("a", { href, ref, ...props }, children)
    ),
  };
});
