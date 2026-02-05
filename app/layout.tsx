import type { Metadata } from "next";
// 폰트는 구글 폰트(Inter)를 가져오는 설정입니다
import { Inter } from "next/font/google";
// 👇 [핵심] 이 줄이 없으면 디자인이 절대 안 먹힙니다!!
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "위오즈 교회",
  description: "말씀 위에 세워지는 차분하고 따뜻한 공동체",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      {/* 폰트와 스타일을 body에 적용하는 부분 */}
      <body className={inter.className}>{children}</body>
    </html>
  );
}