"use client";

import React, { useRef, useState, useEffect } from "react";
import CategoryCard from "./CategoryCard";

interface CategoryItem {
  name: string;
  desc: string;
  bg: string;
  border: string;
  image?: string;
  imageClass?: string;
  isComingSoon?: boolean;
}

interface CategoriesCarouselProps {
  categoriesList: CategoryItem[];
}

export default function CategoriesCarousel({ categoriesList }: CategoriesCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const scrollWidth = container.scrollWidth - container.clientWidth;
      if (scrollWidth <= 0) return;
      
      // Calculate active index based on scroll percentage and number of slides
      const progress = scrollLeft / scrollWidth;
      const index = Math.round(progress * (categoriesList.length - 1));
      setActiveIndex(Math.min(Math.max(index, 0), categoriesList.length - 1));
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [categoriesList.length]);

  const scrollToSlide = (idx: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const cards = container.children;
    if (cards[idx]) {
      (cards[idx] as HTMLElement).scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
      });
      setActiveIndex(idx);
    }
  };

  return (
    <div className="w-full">
      <div
        ref={scrollRef}
        className="flex overflow-x-auto md:overflow-visible py-3 -my-3 pb-6 md:py-0 md:my-0 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 scrollbar-hide snap-x snap-mandatory scroll-px-6"
      >
        {categoriesList.map((cat, idx) => (
          <CategoryCard
            key={idx}
            name={cat.name}
            description={cat.desc}
            imageSrc={cat.image}
            imageClass={cat.imageClass}
            isComingSoon={cat.isComingSoon}
          />
        ))}
        <div className="w-1 flex-shrink-0 md:hidden" />
      </div>

      {/* Pagination Indicator Dots (Mobile / Responsive Only) */}
      <div className="flex md:hidden items-center justify-center gap-2 mt-4">
        {categoriesList.map((_, idx) => {
          const isActive = activeIndex === idx;
          const distance = Math.abs(activeIndex - idx);

          // Dynamic scale based on distance to active item
          let dotStyle = "w-2 h-2 bg-zinc-400";
          if (isActive) {
            dotStyle = "w-7 h-2 bg-black";
          } else if (distance === 1) {
            dotStyle = "w-2 h-2 bg-zinc-400";
          } else if (distance === 2) {
            dotStyle = "w-1.5 h-1.5 bg-zinc-400";
          } else {
            dotStyle = "w-1 h-1 bg-zinc-400";
          }

          return (
            <button
              key={idx}
              onClick={() => scrollToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`rounded-full transition-all duration-300 cursor-pointer ${dotStyle}`}
            />
          );
        })}
      </div>
    </div>
  );
}
