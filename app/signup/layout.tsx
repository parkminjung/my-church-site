import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "회원가입 | 위오즈 교회",
  description: "위오즈 교회 서비스 회원가입",
};

export default function SignupLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
