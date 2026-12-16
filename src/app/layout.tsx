import React from "react";

export const metadata = {
  title: "Qubeshort Studio — Local Programmatic Video IDE",
  description:
    "Open-source local Next.js studio for Qubeshort powered by your local Antigravity, Claude Code, or Codex CLI and Community Asset Vault.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#06080d",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
