
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "황승민 | Portfolio",
  description:
    "중부대학교 정보보호학과에 재학 중인 황승민 포트폴리오입니다.",
  keywords: [
    "황승민",
    "개인 포트폴리오",
    "정보보호",
    "웹 개발",
    "모의해킹",
    "Next.js",
    "TypeScript",
  ],
  openGraph: {
    title: "황승민 | Personal Portfolio",
    description:
      "정보보호와 웹 개발을 학습하고있는 개발자 포트폴리오입니다.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
