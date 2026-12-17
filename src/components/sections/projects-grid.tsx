"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { T } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/section-heading";
import { images } from "@/lib/images";

export function ProjectsGrid() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBySlide = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.firstElementChild as HTMLElement | null;
    const step = slide ? slide.offsetWidth + 16 : track.clientWidth;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="block dark" id="projects">
      <div className="wrap">
        <SectionHeading eyebrow={<T>Selected work</T>} title={<T>Recent projects</T>}>
          <T>A selection of our cabana and aluminium projects.</T>
        </SectionHeading>
        <div className="slider">
          <div className="slider-track" ref={trackRef}>
            {images.projects.map((p) => (
              <Link className="slide frame" href="/#contact" key={p.src}>
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 900px) 85vw, 520px" />
                <span className="tag"><T>{p.tag}</T></span>
              </Link>
            ))}
          </div>
          <div className="slider-controls">
            <button type="button" className="slider-btn" aria-label="Previous project" onClick={() => scrollBySlide(-1)}>&larr;</button>
            <button type="button" className="slider-btn" aria-label="Next project" onClick={() => scrollBySlide(1)}>&rarr;</button>
          </div>
        </div>
      </div>
    </section>
  );
}
