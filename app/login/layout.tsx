import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "로그인 | 위오즈 교회",
  description: "위오즈 교회 서비스 로그인",
};

export default function LoginLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
