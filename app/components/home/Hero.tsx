"use client";

import Image from 'next/image';
import Link from 'next/link';

import { ArrowDown } from 'lucide-react';
import { githubUrl, linkedinUrl } from '@/app/lib/constants';
import { scrollTo } from '@/app/lib/utils';
import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

const LARRY_HIDE_SCROLL_Y = 24;

const BACK_LEG_FADE = 'linear-gradient(to right, #000 94%, transparent), linear-gradient(#000, #000)';
const BACK_LEG_FADE_SIZE = '100% 84%, 100% 17%';
const backLegFadeStyle: CSSProperties = {
  maskImage: BACK_LEG_FADE,
  maskSize: BACK_LEG_FADE_SIZE,
  maskPosition: 'top, bottom',
  maskRepeat: 'no-repeat',
  WebkitMaskImage: BACK_LEG_FADE,
  WebkitMaskSize: BACK_LEG_FADE_SIZE,
  WebkitMaskPosition: 'top, bottom',
  WebkitMaskRepeat: 'no-repeat'
}

export default function Hero() {
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const update = () => setIsAtTop(window.scrollY <= LARRY_HIDE_SCROLL_Y);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const larryScrollClass = `transition-[translate,opacity] duration-500 ease-out motion-reduce:transition-none ${isAtTop ? 'translate-y-0 opacity-100' : 'translate-y-[calc(var(--larry)*1.6)] opacity-0'}`;

  return (
    <section
      id="hero"
      className="min-h-screen flex max-md:flex-col items-center justify-center max-md:justify-between relative overflow-hidden"
      style={{ background: 'var(--gradient-hero)' }}
    >

      <div className="section-container w-full relative z-10 max-md:pb-8 max-md:my-auto">
        <div className="relative grid grid-cols-1 lg:grid-cols-[34rem_minmax(0,1fr)] items-start lg:items-center gap-12 lg:gap-16 xl:gap-24 [--art-left:calc(66vw_-_64px)] [--art-top:clamp(38px,calc(38px_+_(947px_-_100vw)_*_1.1676),247px)] md:max-lg:min-h-[calc(var(--art-top)+var(--hero-art))] [--hero-art:min(34vw,460px)]">

          {/* Text Column */}
          <div className="text-left min-w-0 md:max-lg:max-w-[26rem]">

            {/* Header */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 tracking-tight">
              <span className="hero-settle inline-block">Connor</span>{' '}
              <span className="hero-settle inline-block [--delay:90ms]">Fitzsimmons</span>
            </h1>

            <p className="hero-rise [--delay:220ms] text-xl md:text-2xl text-muted-foreground max-w-2xl mb-10 text-balance">
              Full-stack engineer creating intuitive, <span className="whitespace-nowrap">user-focused</span> web applications
            </p>

            <div className="hero-rise [--delay:320ms] flex flex-wrap items-center justify-start gap-5 mb-12">
              <button
                onClick={() => scrollTo('projects')}
                className="btn-primary cursor-pointer px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-primary/20"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="cursor-pointer px-8 py-4 border-2 border-foreground/20 text-foreground rounded-xl font-medium hover:border-primary hover:text-primary transition-all"
              >
                Get in Touch
              </button>
            </div>

            {/* Social Links */}
            <div className="hero-rise [--delay:420ms] flex items-center justify-start gap-6">
              <Link
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Image src="/images/home/github.svg" alt="GitHub" width={20} height={20} className="dark:invert"/>
              </Link>
              <Link
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Image src="/images/home/linkedin.svg" alt="LinkedIn" width={20} height={20} className="dark:invert"/>
              </Link>
            </div>
          </div>

          {/* Image Column */}
          <div className="max-md:hidden relative min-w-0 h-(--hero-art) w-(--hero-art) md:max-lg:absolute md:max-lg:left-(--art-left) md:max-lg:top-(--art-top) lg:w-auto">
            {/* Circle */}
            <div
              aria-hidden="true"
              className="hero-circle absolute left-1/2 top-0 -translate-x-1/2 size-(--hero-art) rounded-full bg-[#CCFBF1] dark:bg-teal-900/40"
            />
            <Image
              src="/images/home/tabby-cutout.png"
              alt="Tabby cat lying down, looking at the camera"
              width={1076}
              height={1048}
              preload
              sizes="(min-width: 1360px) 464px, 35vw"
              className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[calc(var(--hero-art)+4px)] max-w-none h-auto"
              style={backLegFadeStyle}
            />
          </div>

        </div>
      </div>

      {/* Mobile Image */}
      <div className="md:hidden w-full px-6 [--larry:min(calc((100vw_-_3rem)*1.15),391px)]">
        <div className="relative ml-[calc(50%_-_var(--larry)*0.4375)] w-(--larry) h-[calc(var(--larry)*0.754)] overflow-y-clip">
          {/* Circle */}
          <div
            aria-hidden="true"
            className={`hero-circle absolute left-[calc(var(--larry)*-0.0325)] top-[calc(var(--larry)*0.12)] w-[94%] aspect-square rounded-full bg-[#CCFBF1] dark:bg-teal-900/40 ${larryScrollClass}`}
          />
          <Image
            src="/images/home/larry-cutout.png"
            alt="Black cat looking up at the camera"
            width={1432}
            height={600}
            sizes="(min-width: 388px) 704px, 207vw"
            className={`absolute top-0 left-[calc(var(--larry)*-0.3094)] w-[calc(var(--larry)*1.8013)] max-w-none h-auto ${larryScrollClass}`}
          />
        </div>
      </div>

      {/* Navigation Arrow */}
      <button
        onClick={() => scrollTo('projects')}
        className="max-md:hidden cursor-pointer absolute bottom-10 left-1/2 -translate-x-1/2"
        aria-label="Scroll to projects"
      >
        <ArrowDown className={`w-6 h-6 text-muted-foreground ${isAtTop ? 'hero-nudge' : ''}`}/>
      </button>

    </section>
  );
}
