"use client";

import React from "react";

interface CategoryCardProps {
  name: string;
  description: string;
  bgClass?: string;
  borderClass?: string;
  imageSrc?: string;
  imageClass?: string;
  onClick?: () => void;
}

export default function CategoryCard({ name, description, imageSrc, imageClass, onClick }: CategoryCardProps) {
  return (
    <div
      onClick={onClick}
      className="liquid-glass-card cursor-pointer p-8 rounded-3xl flex flex-col items-start gap-4 min-h-[420px] w-full max-w-[290px] sm:max-w-none mx-auto flex-shrink-0 snap-start group"
    >
      <div className="flex flex-col gap-2.5 z-10 text-left">
        <h3 className="text-xl font-extrabold text-zinc-900 tracking-tight leading-tight">
          {name}
        </h3>
        <p className="text-sm text-zinc-650 leading-relaxed font-medium max-w-1000%]">
          {description}
        </p>
      </div>

      {/* Empty space at the bottom for future images */}
      <div className="flex-1 w-full" />

      {imageSrc && (
        <img
          src={imageSrc}
          alt={name}
          className={`absolute bottom-[-8px] right-0 left-0 mx-auto z-0 group-hover:scale-105 transition-transform duration-300 ${imageClass || "max-h-[75%] w-[110%] h-auto"}`}
        />
      )}
    </div>
  );
}
