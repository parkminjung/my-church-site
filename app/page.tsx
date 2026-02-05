// app/page.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import SermonSection from "./components/SermonSection";

type ServiceInfo = {
  name: string;
  time: string;
  description: string;
};

type Ministry = {
  name: string;
  description: string;
};

type Notice = {
  id: number;
  title: string;
  date: string;
};

const serviceInfos: ServiceInfo[] = [
  {
    name: "주일예배",
    time: "주일 오전 11:00",
    description: "본당 2층 대예배실",
  },
  {
    name: "수요예배",
    time: "수요일 저녁 7:30",
    description: "본당 2층 대예배실",
  },
  {
    name: "새벽기도회",
    time: "매일 새벽 5:30",
    description: "본당 1층 소예배실",
  },
];

const ministries: Ministry[] = [
  {
    name: "다음세대 사역",
    description: "영유아부부터 청년부까지 함께 자라는 공동체.",
  },
  {
    name: "선교 사역",
    description: "땅 끝까지 복음을 전하는 선교 비전.",
  },
  {
    name: "찬양 사역",
    description: "예배 가운데 하나님을 높이는 찬양팀과 찬양대.",
  },
  {
    name: "교육 사역",
    description: "말씀을 중심으로 한 체계적인 양육 프로그램.",
  },
];

const notices: Notice[] = [
  { id: 1, title: "2026년 2월 첫째주 교회 소식", date: "2026-02-01" },
  { id: 2, title: "신규 등록 교우 환영 안내", date: "2026-01-25" },
  { id: 3, title: "단기 선교 신청 안내", date: "2026-01-18" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader />

      <main className="flex flex-col">
        <HeroSection />
        <ServiceStrip />
        <SermonSection />
        <AboutAndPastorSection />
        <MinistrySection />
        <NoticeSection />
        <LocationSection />
      </main>

      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navItems = [
    { href: "#about", label: "교회소개" },
    { href: "#sermon", label: "예배 · 설교" },
    { href: "#ministries", label: "사역소개" },
    { href: "#notices", label: "교회소식" },
    { href: "#location", label: "오시는 길" },
  ];

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/logoo.png"
            alt="위오즈 교회"
            width={400}
            height={120}
            quality={100}
            className="h-14 w-auto origin-left scale-[1.15] object-contain transform-gpu md:h-16 md:scale-[1.2]"
            priority
            sizes="(max-width: 768px) 200px, 300px"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden flex-1 items-center justify-end gap-6 text-sm font-medium text-slate-700 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
          <div className="ml-8 flex items-center gap-5 md:ml-10 md:gap-6">
            <Link
              href="/login"
              className="border-b-2 border-slate-900 pb-0.5 font-semibold text-slate-900 hover:border-slate-600 hover:text-slate-700"
            >
              로그인
            </Link>
            <Link
              href="/signup"
              className="border-b-2 border-slate-900 pb-0.5 font-semibold text-slate-900 hover:border-slate-600 hover:text-slate-700"
            >
              회원가입
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label="메뉴 열기"
        >
          <span
            className={`block h-0.5 w-6 bg-slate-700 transition-all ${
              isMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-slate-700 transition-all ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-slate-700 transition-all ${
              isMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm md:hidden"
            onClick={closeMenu}
          />
          {/* Menu Drawer */}
          <nav className="absolute left-0 right-0 top-full border-b border-slate-200 bg-white shadow-lg md:hidden">
            <div className="mx-auto max-w-6xl px-4 py-4">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-2 flex flex-col gap-1 border-t border-slate-100 pt-2">
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className="border-b-2 border-slate-900 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    로그인
                  </Link>
                  <Link
                    href="/signup"
                    onClick={closeMenu}
                    className="border-b-2 border-slate-900 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    회원가입
                  </Link>
                </div>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-slate-100"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 md:flex-row md:items-center md:py-20">
        <div className="flex-1 space-y-6">
          <p className="text-sm font-medium tracking-[0.25em] text-slate-500">
            WIOS CHURCH
          </p>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-4xl">
            말씀 위에 세워지는
            <br />
            차분하고 따뜻한 공동체
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600 md:text-base">
            위오즈 교회는 말씀과 기도로 성도를 세워가며,
            일상 속에서 복음을 살아내는 건강한 교회를 꿈꿉니다.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="#services"
              className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-slate-800"
            >
              예배 안내 보기
            </Link>
            <Link
              href="#location"
              className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 hover:border-slate-400 hover:bg-white"
            >
              오시는 길 안내
            </Link>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-100 px-4 py-12 md:h-64 md:py-16">
          <p className="text-center text-sm font-medium text-slate-500 md:text-base">
            교회 사진 삽입
          </p>
        </div>
      </div>
    </section>
  );
}

function ServiceStrip() {
  return (
    <section
      id="services"
      className="border-b border-slate-100 bg-white py-8 md:py-10"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-base font-semibold text-slate-900 md:text-lg">
            예배 안내
          </h2>
          <p className="text-xs text-slate-500 md:text-sm">
            처음 방문하시는 분들을 위해 예배 시간을 안내드립니다.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {serviceInfos.map((service) => (
            <div
              key={service.name}
              className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-4 shadow-sm md:px-5 md:py-5"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {service.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {service.time}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function AboutAndPastorSection() {
  return (
    <section
      id="about"
      className="bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4">
        {/* ✅ [수정 1] 여백 확보 (PC/태블릿)
          제목 아래 여백을 mb-12에서 'mb-24'로 2배 늘렸습니다.
          이제 PC에서 사진이 위로 튀어나와도 제목과 절대 겹치지 않습니다.
        */}
        <h2 className="mb-24 text-2xl font-bold text-slate-900 md:text-3xl">
          담임목사
        </h2>

        <div className="relative">
          {/* ✅ [수정 2] 모바일 전용 사진 위치 변경
            원래 텍스트 박스 안에 있던 것을 '박스 밖(위)'으로 빼냈습니다.
            HTML 구조상 사진이 먼저 나오므로, 모바일에서 자연스럽게 사진이 위에 배치됩니다.
          */}
          <div className="mb-8 flex justify-center md:hidden">
             <div className="relative h-[300px] w-[220px] overflow-hidden rounded-2xl border-4 border-white shadow-xl">
              <Image
                src="/images/moksa.png"
                alt="담임목사"
                fill
                className="object-cover object-top"
                sizes="220px"
              />
            </div>
          </div>

          {/* 텍스트 박스 (어두운 배경) */}
          <div className="rounded-[2.5rem] bg-slate-900/95 p-6 shadow-xl md:ml-24 md:p-12 md:pl-48 lg:pl-56">
            <div className="flex flex-col space-y-6 text-slate-100/90 md:space-y-8">
              <h3 className="text-2xl font-bold leading-snug text-white md:text-3xl">
                온전한 제자로 겸손히 섬기겠습니다.
              </h3>

              <div className="space-y-4 text-base leading-relaxed md:text-lg">
                <p>
                  위오즈 교회는 말씀과 기도로 성도를 세우며, 제자훈련에 눈물과
                  기도와 헌신을 쏟아 왔습니다. 지역과 세대를 아우르는 공동체
                  안에서 평신도를 깨우고, 일상 속에서 그리스도를 따르는 삶에
                  초점을 맞추어 왔습니다.
                </p>
                <p>
                  이제 포스트모더니즘과 네트워킹 시대를 맞아, 교회 안의
                  제자도에서 삶의 현장—가정, 일터, 사회—으로 제자훈련이
                  확장되어야 할 때입니다.
                </p>
              </div>

              <blockquote className="border-l-4 border-blue-400 pl-4 text-xl font-bold leading-snug text-white italic md:text-2xl">
                &ldquo;한국 교회와 함께 은혜의 군단을 이루어 열방을 섬기는
                소명에 쓰임받기를 기도합니다.&rdquo;
              </blockquote>

              <div className="space-y-4 text-base leading-relaxed md:text-lg">
                <p>
                  현장 사역으로서 제자훈련의 원형은 예수님의 성육신입니다.
                  위오즈 교회는 포스트모더니즘 시대의 껍질을 깨는 21세기형
                  예수님의 실천적 제자도를 지향합니다.
                </p>
                <p className="font-bold text-white">
                  첫째, 다음 세대에 신앙을 계승하는 교회로 쓰임받기를
                  기도합니다.
                </p>
              </div>
               <div className="pt-4">
                <Link
                    href="/about"
                    className="inline-flex rounded-full border-2 border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-slate-900"
                >
                    교회 소개 더 보기
                </Link>
               </div>
            </div>
          </div>

          {/* PC 전용 사진 (겹침 효과)
            이 코드는 그대로지만, 위에서 제목 여백을 늘렸기 때문에 이제 겹치지 않습니다.
          */}
          <div className="absolute -top-10 left-0 hidden md:block lg:-top-16">
            <div className="relative h-[380px] w-[280px] overflow-hidden rounded-3xl border-[6px] border-white bg-slate-200 shadow-2xl lg:h-[420px] lg:w-[300px]">
              <Image
                src="/images/moksa.png"
                alt="담임목사"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 280px, 300px"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



function MinistrySection() {
  return (
    <section
      id="ministries"
      className="border-b border-slate-100 bg-slate-50 py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8">
          <h2 className="text-base font-semibold text-slate-900 md:text-lg">
            사역 소개
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            다양한 사역을 통해 교회 안팎으로 복음을 전하고 섬깁니다.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {ministries.map((ministry) => (
            <div
              key={ministry.name}
              className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-sm"
            >
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {ministry.name}
                </h3>
                <p className="mt-2 text-xs text-slate-600">
                  {ministry.description}
                </p>
              </div>
              <Link
                href="/ministries"
                className="mt-3 text-xs font-medium text-slate-700 underline-offset-4 hover:underline"
              >
                자세히 보기
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NoticeSection() {
  return (
    <section
      id="notices"
      className="border-b border-slate-100 bg-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-6 flex items-baseline justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900 md:text-lg">
              교회 소식
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              예배 및 사역과 관련된 주요 소식을 확인하세요.
            </p>
          </div>
          <Link
            href="/notices"
            className="text-xs font-medium text-slate-700 underline-offset-4 hover:underline md:text-sm"
          >
            전체 공지 보기
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 md:p-5">
          <ul className="divide-y divide-slate-200">
            {notices.map((notice) => (
              <li
                key={notice.id}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-sm text-slate-900">{notice.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {notice.date}
                  </p>
                </div>
                <Link
                  href={`/notices/${notice.id}`}
                  className="text-xs font-medium text-slate-700 underline-offset-4 hover:underline"
                >
                  자세히
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section
      id="location"
      className="border-b border-slate-100 bg-slate-50 py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8">
          <h2 className="text-base font-semibold text-slate-900 md:text-lg">
            오시는 길
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            예배당 위치와 주차, 대중교통 안내입니다.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[1.4fr,1fr] md:items-start">
          <div className="rounded-2xl bg-slate-200 p-4 md:p-5">
            {/* Replace with real map (Kakao/Google map embed) */}
            <div className="flex h-64 items-center justify-center rounded-xl bg-slate-300 text-xs text-slate-700 md:h-72">
              지도 영역 (Map Placeholder)
            </div>
          </div>

          <div className="space-y-4 rounded-2xl bg-white p-4 shadow-sm md:p-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                교회 주소
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                (우) 00000 서울시 ○○구 ○○로 00길 00 위오즈 교회
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                연락처 안내
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                전화: 02-000-0000
                <br />
                이메일: 123min9026@gmail.com
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                주차 및 대중교통
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                교회 내 지상/지하 주차장 이용 가능하며, 주일에는 안내 봉사자의
                안내를 따라주시기 바랍니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-slate-900 py-8 text-slate-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1 text-sm">
          <p className="font-semibold">위오즈 교회</p>
          <p className="text-xs text-slate-400">
            (우) 00000 서울시 ○○구 ○○로 00길 00
          </p>
          <p className="text-xs text-slate-400">
            TEL 02-000-0000 · FAX 02-000-0001 / 
          </p>
        </div>
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} 본 페이지는 위오즈 팀에서 만든 포트폴리오용 페이지입니다.
      
        </p>
      </div>
    </footer>
  );
}