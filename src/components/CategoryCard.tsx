"use client";

import React from "react";

interface CategoryCardProps {
  name: string;
  description: string;
  imageSrc?: string;
  imageClass?: string;
  isComingSoon?: boolean;
  onClick?: () => void;
}

export default function CategoryCard({ name, description, imageSrc, imageClass, isComingSoon, onClick }: CategoryCardProps) {
  if (isComingSoon) {
    return (
      <div
        onClick={onClick}
        className="liquid-glass-card cursor-pointer p-8 rounded-3xl flex flex-col items-center justify-center text-center gap-4 min-h-[400px] w-full max-w-[290px] sm:max-w-none mx-auto flex-shrink-0 snap-start border-dashed border-zinc-300/80 bg-white/20 hover:bg-white/35 transition-all duration-300 group"
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-zinc-100/60 border border-zinc-200/30 flex items-center justify-center mb-1">
            <svg className="w-6 h-6 text-zinc-900" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 7h-1.21c.13-.41.21-.9.21-1.5C19 3.57 17.43 2 15.5 2c-1.62 0-2.7 1.48-3.4 3.09C11.41 3.58 10.27 2 8.5 2 6.57 2 5 3.57 5 5.5c0 .6.08 1.09.21 1.5H4c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2v7c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-7c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2m-4.5-3c.83 0 1.5.67 1.5 1.5C17 7 16.37 7 16 7h-2.48c.51-1.58 1.25-3 1.98-3M7 5.5C7 4.67 7.67 4 8.5 4c.89 0 1.71 1.53 2.2 3H8c-.37 0-1 0-1-1.5M4 9h7v2H4zm2 11v-7h5v7zm12 0h-5v-7h5zm-5-9V9.08s.01-.06.02-.08H20v2z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-extrabold text-zinc-800 tracking-tight leading-tight">
            Coming Soon
          </h3>
          <p className="text-xs text-zinc-600 font-semibold leading-relaxed max-w-[200px]">
            More events, more moments, more memories, adding soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="liquid-glass-card cursor-pointer p-8 rounded-3xl flex flex-col items-start gap-4 min-h-[400px] w-full max-w-[290px] sm:max-w-none mx-auto flex-shrink-0 snap-start group"
    >
      <div className="flex flex-col gap-2.5 z-10 text-left w-full">
        <div className="flex items-center justify-between gap-2 w-full">
          <h3 className="text-xl font-extrabold text-zinc-800 tracking-tight leading-tight">
            {name}
          </h3>
        </div>
        <p className="text-sm text-zinc-650 leading-relaxed font-medium max-w-[100%]">
          {description}
        </p>
      </div>

      {/* Empty space at the bottom for future images */}
      <div className="flex-1 w-full" />

      {imageSrc && (
        <img
          src={imageSrc}
          alt={name}
          className={`absolute bottom-[-32px] right-0 left-0 mx-auto z-0 group-hover:scale-105 transition-transform duration-300 ${imageClass || "max-h-[75%] w-[110%] h-auto"}`}
        />
      )}
    </div>
  );
}
