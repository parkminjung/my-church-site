"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

export type Sermon = {
  id: number;
  title: string;
  date: string;
  serviceType: string;
  description: string;
  image: string;
};

const sermons: Sermon[] = [
  {
    id: 1,
    title: "하나님께서 인도하시는 길",
    date: "2026-01-25",
    serviceType: "주일예배",
    description:
      "시편 23편의 말씀을 통해, 우리의 일상 가운데 함께 하시는 선한 목자의 인도하심을 살펴봅니다.",
    image: "/images/sulgyo1.png",
  },
  {
    id: 2,
    title: "흔들림 속에서도 붙드시는 하나님",
    date: "2026-01-25",
    serviceType: "주일예배",
    description: "어려운 때에도 주님의 손이 우리를 붙드심을 믿으며 나아갑니다.",
    image: "/images/sulgyo2.png",
  },
  {
    id: 3,
    title: "말씀 위에 세워진 삶",
    date: "2026-01-18",
    serviceType: "주일예배",
    description: "성경 말씀 위에 세워진 견고한 신앙의 삶을 함께 묵상합니다.",
    image: "/images/sulgyo3.png",
  },
  {
    id: 4,
    title: "기도의 자리로 부르시는 하나님",
    date: "2026-01-11",
    serviceType: "수요예배",
    description: "주님께서 우리를 기도의 자리로 부르시는 뜻을 살펴봅니다.",
    image: "/images/sulgyo4.png",
  },
];

function SermonCard({
  sermon,
  isActive,
}: {
  sermon: Sermon;
  isActive: boolean;
}) {
  return (
    <article
      className={`relative h-full w-full overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-500 ease-out ${
        isActive ? "scale-100 opacity-100 shadow-xl" : "scale-[0.88] opacity-50"
      }`}
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl bg-slate-200">
        <Image
          src={sermon.image}
          alt={sermon.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 280px, 320px"
        />
      </div>
      <div className="flex flex-col p-4 md:p-5">
        <p className="text-xs font-medium text-slate-500">
          {sermon.date} · {sermon.serviceType}
        </p>
        <h3 className="mt-1 line-clamp-2 text-base font-semibold text-slate-900 md:text-lg">
          {sermon.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {sermon.description}
        </p>
        <div
          className={`mt-4 flex gap-2 transition-opacity duration-300 ${
            isActive ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <button
            type="button"
            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
          >
            설교 영상 보기
          </button>
          <button
            type="button"
            className="rounded-full border border-slate-300 px-4 py-2 text-xs font-medium text-slate-800 hover:border-slate-400 hover:bg-white"
          >
            설교 요약 읽기
          </button>
        </div>
      </div>
    </article>
  );
}

export default function SermonSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section
      id="sermon"
      className="border-b border-slate-100 bg-slate-50 py-10 md:py-14"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex items-baseline justify-between">
          <h2 className="text-base font-semibold text-slate-900 md:text-lg">
            최근 설교
          </h2>
          <Link
            href="/sermons"
            className="text-xs font-medium text-slate-600 hover:text-slate-900 md:text-sm"
          >
            모든 설교 보기
          </Link>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            className="sermon-prev absolute left-0 top-1/2 z-10 hidden h-12 w-12 -translate-x-4 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-lg transition hover:bg-slate-50 disabled:opacity-50 md:flex"
            aria-label="이전 설교"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            className="sermon-next absolute right-0 top-1/2 z-10 hidden h-12 w-12 translate-x-4 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-lg transition hover:bg-slate-50 disabled:opacity-50 md:flex"
            aria-label="다음 설교"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <Swiper
            initialSlide={0}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setActiveIndex(swiper.activeIndex);
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            modules={[Autoplay]}
            spaceBetween={16}
            slidesPerView="auto"
            centeredSlides
            loop={false}
            rewind={true}
            speed={600}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              320: { spaceBetween: 16 },
              768: { spaceBetween: 24 },
            }}
            className="!pb-4"
          >
            {sermons.map((sermon, index) => (
              <SwiperSlide
                key={sermon.id}
                className="!w-[280px] md:!w-[320px]"
              >
                {({ isActive }) => (
                  <SermonCard
                    sermon={sermon}
                    isActive={isActive}
                  />
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          {/* 커스텀 페이지네이션: activeIndex와 동기화, 슬라이더 아래 배치 */}
          <div className="mt-6 flex justify-center gap-2">
            {sermons.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => swiperRef.current?.slideTo(i)}
                className={`h-2 rounded-full transition-all ${
                  i === activeIndex ? "w-6 bg-slate-900" : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
                aria-label={`설교 ${i + 1}로 이동`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
