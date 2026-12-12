"use client";

import Image from "next/image";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";

import "swiper/css";

interface ImagesProps {
  images?: ProjectImage[];
  projectName: string;
}

export default function Images({ images, projectName }: ImagesProps) {

  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (!images || images.length === 0) return null;

  const hasMultiple = images.length > 1;
  const activeImage = images[activeIndex] ?? images[0];

  return (
    <section className="mb-16 md:mb-20" aria-roledescription="carousel" aria-label={`${projectName} screenshots`}>
      <div className="case-unveil relative">
        <Swiper
          modules={[A11y, Keyboard]}
          a11y={{ itemRoleDescriptionMessage: "slide", slideLabelMessage: "{{index}} of {{slidesLength}}" }}
          keyboard={{ enabled: true, onlyInViewport: true }}
          loop={hasMultiple}
          speed={450}
          onBeforeInit={(instance) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) instance.params.speed = 0;
          }}
          slidesPerView={1}
          onSwiper={setSwiper}
          onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
          className="w-full aspect-[16/9] rounded-xl sm:rounded-2xl border border-border bg-muted"
        >
          {images.map((image, index) => (
            <SwiperSlide key={image.src} className="relative">
              <Image
                src={image.src}
                alt={`${projectName}: ${image.caption}`}
                fill
                priority={index === 0}
                sizes="(min-width: 1152px) 1104px, 100vw"
                className="object-contain"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Chevrons */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => swiper?.slidePrev()}
              aria-label="Previous screenshot"
              className="hidden sm:flex cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background/80 border border-border items-center justify-center text-foreground hover:bg-background active:scale-90 transition-[background-color,scale] duration-150"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true"/>
            </button>
            <button
              type="button"
              onClick={() => swiper?.slideNext()}
              aria-label="Next screenshot"
              className="hidden sm:flex cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background/80 border border-border items-center justify-center text-foreground hover:bg-background active:scale-90 transition-[background-color,scale] duration-150"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true"/>
            </button>
          </>
        )}
      </div>

      {/* Caption & Dots */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          <span key={activeIndex} className="case-caption inline-block">
            <span className="text-foreground font-medium">{activeImage.caption}</span>
            {hasMultiple && <span className="tabular-nums">{` · ${activeIndex + 1} / ${images.length}`}</span>}
          </span>
        </p>

        {hasMultiple && (
          <div className="flex">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => swiper?.slideToLoop(index)}
                aria-label={`Show screenshot ${index + 1}: ${image.caption}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`cursor-pointer relative h-6 w-8 after:absolute after:inset-x-1 after:top-1/2 after:h-1.5 after:-translate-y-1/2 after:rounded-full after:transition-colors ${
                  index === activeIndex
                    ? "after:bg-foreground"
                    : "after:bg-muted-foreground/35 hover:after:bg-muted-foreground/65"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
