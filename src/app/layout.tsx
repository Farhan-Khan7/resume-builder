import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RIREKI — AI Resume Studio",
  description: "Your story, beautifully structured. Create an ATS-ready resume in the RIREKI studio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
