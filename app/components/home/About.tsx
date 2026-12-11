import ScrollReveal from "@/app/components/shared/ScrollReveal";

import { stackLayers, tools } from "@/app/lib/constants";
import { skillIcons, type SkillIconName } from "@/app/lib/skillIcons";
import { getYearsOfExperience } from "@/app/lib/utils";
import type { CSSProperties } from "react";

interface SkillProps {
  name: string;
  icon: SkillIconName;
  index?: number;
}

function Skill({ name, icon, index = 0 }: SkillProps) {
  const glyph = skillIcons[icon];
  const style = {
    color: "hex" in glyph ? glyph.hex : "var(--color-foreground)",
    scale: "scale" in glyph ? glyph.scale : 1
  } as CSSProperties;

  return (
    <li
      className="inline-flex items-center gap-2.5 text-sm font-medium text-card-foreground"
      style={{ "--j": index } as CSSProperties}
    >
      <svg
        viewBox={"viewBox" in glyph ? glyph.viewBox : "0 0 24 24"}
        aria-hidden="true"
        fill="currentColor"
        className="size-5 shrink-0"
        style={style}
      >
        <path d={glyph.path}/>
      </svg>
      {name}
    </li>
  );
}

function layerId(name: string) {
  return `stack-${name.toLowerCase().replace(/[^a-z]+/g, "-")}`;
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-secondary">
      <div className="section-container">

        {/* Bio */}
        <div className="max-w-2xl mb-14 md:mb-20">
          <h2 id="about-title" className="section-title text-foreground">About Me</h2>
          <ScrollReveal as="div" className="space-y-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            <p className="reveal-text">
              I&apos;m a software engineer with a background in mechatronics engineering, which
              shapes how I approach systems thinking, problem decomposition, and <span className="whitespace-nowrap">long-term</span> reliability
              in the software I&nbsp;build.
            </p>
            <p className="reveal-text" style={{ transitionDelay: "240ms" }}>
              With {getYearsOfExperience(2022)}+ years of experience building web and mobile applications,
              I focus on solving problems with clear, practical solutions that emphasize clarity,
              maintainability, and scalability.
            </p>
          </ScrollReveal>
        </div>

        {/* Stack */}
        <h3 className="text-lg md:text-xl font-semibold text-foreground mb-6">Stack</h3>
        <ScrollReveal as="div" className="stack-build grid lg:grid-cols-[minmax(0,1fr)_15rem] gap-6 lg:gap-8 items-stretch">

          {/* Layers */}
          <ol>
            {stackLayers.map((layer, index) => (
              <li
                key={layer.name}
                className="relative grid sm:grid-cols-[9rem_minmax(0,1fr)] items-start gap-x-6 gap-y-3 pl-9 pb-4 last:pb-0 [--node:10px] sm:[--node:26px]"
                style={{ "--i": index } as CSSProperties}
              >
                {index < stackLayers.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[7px] top-(--node) h-full w-0.5">
                    <span className="stack-line absolute inset-0 bg-primary/25"/>
                    <span className="stack-signal absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/20"/>
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="stack-node absolute left-0 top-[calc(var(--node)-0.5rem)] size-4 rounded-full border-[3px] border-primary bg-secondary"
                />
                <h4 id={layerId(layer.name)} className="text-sm font-semibold leading-5 text-foreground sm:pt-4">{layer.name}</h4>
                <ul
                  aria-labelledby={layerId(layer.name)}
                  className="stack-band flex flex-wrap gap-x-6 gap-y-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-chip"
                >
                  {layer.items.map((item, itemIndex) => (
                    <Skill key={item.name} name={item.name} icon={item.icon} index={itemIndex}/>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          {/* Tools */}
          <div className="stack-tools rounded-2xl border border-dashed border-foreground/20 p-5">
            <h4 id="stack-tools" className="text-sm font-semibold text-foreground mb-4">Tools</h4>
            <ul aria-labelledby="stack-tools" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-x-6 gap-y-3">
              {tools.map((item) => (
                <Skill key={item.name} name={item.name} icon={item.icon}/>
              ))}
            </ul>
          </div>

        </ScrollReveal>

      </div>
    </section>
  );
}
