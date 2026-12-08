import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Grace & Freddy — 12.12.26 | Wedding Photobooth",
  description:
    "The Wedding of Grace & Freddy (12.12.26). Pilih frame, foto 4 gaya seru, dan abadikan momen di album pernikahan kami.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FAF7F0] text-[#1E2D24] font-sans selection:bg-[#E8D8B0]">
        {children}
      </body>
    </html>
  );
}
