import type { ReactNode } from "react";

export const metadata = {
  title: "Slice Systems 🍕",
  description: "Pizza, engineered.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui", margin: 0, background: "#fffaf3", color: "#2b1d0e" }}>{children}</body>
    </html>
  );
}
