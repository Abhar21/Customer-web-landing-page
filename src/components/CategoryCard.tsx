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
        className="liquid-glass-card cursor-pointer p-8 rounded-3xl flex flex-col items-center justify-center text-center gap-4 min-h-[400px] w-full max-w-[290px] sm:max-w-none mx-auto flex-shrink-0 snap-start border-dashed border-zinc-300/80 bg-white/20 hover:bg-white/35 transition-all duration-300 group overflow-hidden relative"
      >
        {/* Floating background doodle icons (WhatsApp style) */}
        <svg className="absolute top-6 left-6 w-8 h-8 text-zinc-900/[0.08] -rotate-12 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16.83 7.17c-.1-.1-.21-.2-.32-.3.3-.51.49-1.12.49-1.87 0-2.93-2.39-4-4-4v2c.46 0 2 .17 2 2 0 .18-.03.33-.07.48-1.1-.89-2.21-1.63-3.24-2.13-2.49-1.19-3.76-.69-4.39-.06-.17.17-.32.38-.44.65s-.04.11-.04.11c-.04.1-.07.2-.1.31L2.49 17.34a3.27 3.27 0 0 0 .81 3.36c.63.63 1.47.97 2.33.97.34 0 .69-.05 1.03-.16l13.14-4.28c.08-.03.17-.05.25-.08h.02c.27-.12.48-.27.65-.44.63-.63 1.13-1.9-.06-4.39a15.6 15.6 0 0 0-1.47-2.41c.76-.52 1.7-.91 2.83-.91V7c-1.67 0-3.03.59-4.08 1.34-.35-.39-.71-.78-1.09-1.17Zm-4.98 10c-.42-.2-.89-.49-1.36-.84-.51-.38-1.02-.82-1.51-1.31s-.93-.99-1.31-1.51a9 9 0 0 1-.84-1.36c-.18-.38-.26-.64-.29-.81l1.05-3.23c.8 1.52 2.04 3.17 3.58 4.71s3.19 2.78 4.71 3.58l-3.23 1.05c-.16-.03-.43-.1-.81-.29Zm-5.81 2.44a1.31 1.31 0 0 1-1.65-1.65l1.26-3.87c.13.2.26.4.41.61.44.59.94 1.17 1.5 1.73s1.14 1.06 1.73 1.5.21.15.41.28.61.41L6.03 19.6Zm13.26-4.32s-.01 0-.02.01l-.16.05c-.3.04-.94-.04-1.94-.51-1.43-.68-3.06-1.9-4.59-3.43S9.85 8.25 9.16 6.82c-.48-1-.56-1.64-.51-1.94l.05-.16s0-.02.01-.02c.04-.04.15-.07.33-.07.34 0 .93.12 1.79.52.8.38 1.67.95 2.55 1.63-.68.2-1.32.21-1.37.21v2c.84 0 2.03-.2 3.05-.76.12.12.25.22.37.34.36.36.7.72 1.02 1.09-.85.95-1.29 1.8-1.33 1.88l1.79.89s.28-.54.8-1.17c.46.65.86 1.29 1.15 1.9.62 1.3.57 2 .45 2.12Z"></path>
        </svg>

        <svg className="absolute top-10 right-6 w-8 h-8 text-zinc-900/[0.08] rotate-12 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 5h-6V2h-2v3H5C3.35 5 2 6.35 2 8v12c0 .55.45 1 1 1h18c.55 0 1-.45 1-1V8c0-1.65-1.35-3-3-3M5 7h14c.55 0 1 .45 1 1v3.12c-.9.23-1.47.73-1.92 1.13-.51.45-.84.75-1.59.75s-1.08-.3-1.59-.75c-.59-.53-1.41-1.25-2.92-1.25s-2.32.72-2.91 1.25c-.51.45-.84.75-1.59.75s-1.08-.3-1.58-.75c-.45-.4-1.02-.9-1.91-1.13V8c0-.55.45-1 1-1ZM4 19v-5.71c.19.12.37.27.58.46.59.53 1.41 1.25 2.91 1.25s2.32-.72 2.91-1.25c.51-.45.84-.75 1.59-.75s1.08.3 1.59.75c.59.53 1.41 1.25 2.92 1.25s2.32-.72 2.92-1.25c.21-.19.39-.34.59-.46v5.72H4Z"></path>
        </svg>

        <svg className="absolute bottom-10 left-6 w-8 h-8 text-zinc-900/[0.08] rotate-12 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2c-4.41 0-8 3.59-8 8 0 5.12 3.1 9.35 7.07 9.93L9 22h6l-2.07-2.07C16.91 19.35 20 15.12 20 10c0-4.41-3.59-8-8-8m0 16c-3.31 0-6-3.59-6-8 0-3.31 2.69-6 6-6s6 2.69 6 6c0 4.41-2.69 8-6 8"></path>
          <path d="M8 10h2c0-1.1.9-2 2-2V6c-2.21 0-4 1.79-4 4"></path>
        </svg>

        <svg className="absolute bottom-10 right-6 w-8 h-8 text-zinc-900/[0.08] -rotate-12 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
          <path d="M15.8 4.4a.99.99 0 0 0-1.19-.32l-1.69.71a3.504 3.504 0 0 0-6.93.72c0 .7.21 1.36.59 1.93L2.61 9.09c-.37.16-.62.52-.62.92v8a1 1 0 0 0 .84.99l18 3c.05 0 .11.01.16.01.23 0 .46-.08.65-.24.22-.19.35-.47.35-.76v-8c0-.22-.07-.43-.2-.6l-6-8Zm-1.13 1.82 4.46 5.95L5.74 9.94l2.68-1.11c.07.02.13.03.2.05.06.02.12.03.18.04.23.05.46.08.7.08.18 0 .35-.02.52-.04.06 0 .11-.02.16-.03.12-.02.23-.05.34-.08.06-.02.12-.04.17-.06.1-.04.21-.08.31-.13.05-.03.11-.06.16-.08.1-.05.2-.11.29-.18.05-.03.09-.06.13-.1.1-.07.19-.15.28-.24.03-.03.07-.06.1-.1.1-.1.19-.2.27-.31.02-.03.04-.05.06-.08.09-.13.18-.26.26-.41 0-.01.02-.03.03-.04 0-.02.02-.03.03-.05l2.04-.85ZM9.5 4c.83 0 1.5.67 1.5 1.5 0 .16-.03.34-.07.48-.25.71-1.03 1.11-1.73.98-.12-.02-.24-.06-.35-.11-.51-.25-.84-.78-.84-1.35 0-.83.67-1.5 1.5-1.5ZM4 17.15v-5.47l16 2.67v1.97L6.16 14.01l-.33 1.97 14.16 2.36v1.47l-16-2.67Z"></path>
        </svg>

        <svg className="absolute top-1/2 left-4 -translate-y-1/2 w-8 h-8 text-zinc-900/[0.08] -rotate-45 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
          <path d="m21.45 5.83 1.11-1.66-3-2a1.003 1.003 0 0 0-1.41.32L15.44 7h-4.48a4.44 4.44 0 0 0-1.27-2.68C8.84 3.47 7.71 3 6.51 3s-2.33.47-3.18 1.32S2.01 6.3 2.01 7.5s.47 2.33 1.32 3.18a4.46 4.46 0 0 0 2.94 1.29c.16.62.38 1.21.68 1.76l-.03.05s.04.02.07.03a8.02 8.02 0 0 0 6.03 4.11v2.07h-3v2h8v-2h-3v-2.07c3.94-.49 7-3.86 7-7.93v-2c0-.55-.45-1-1-1h-3.23l1.55-2.59 2.13 1.42ZM4 7.5c0-.67.26-1.3.73-1.77.95-.94 2.59-.94 3.54 0 .35.35.59.79.68 1.27H7c-.55 0-1 .45-1 1v1.95A2.49 2.49 0 0 1 4 7.5M14 16c-1.5 0-2.87-.56-3.92-1.47.08 0 .15.01.23.01 1.48 0 2.96-.4 4.23-1.19 1.43-.89 3.21-1.11 4.82-.65a5.99 5.99 0 0 1-5.35 3.3Zm6-6c0 .27-.02.53-.06.79-2.16-.62-4.55-.33-6.47.86-1.49.93-3.36 1.14-5.03.6C8.16 11.55 8 10.8 8 10V9h12z"></path>
        </svg>

        <svg className="absolute top-24 left-24 w-8 h-8 text-zinc-900/[0.08] rotate-12 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16.99 2.89A.996.996 0 0 0 16 2H8c-.51 0-.94.38-.99.89l-1 9V12c0 2.97 2.17 5.43 5 5.91V20h-3v2h8v-2h-3v-2.09c2.83-.48 5-2.94 5-5.91v-.11l-1-9ZM15.1 4l.46 4.15c-1.45-.38-3 0-4.23 1.11-.93.83-2.06.96-3.06.38l.63-5.63h6.21ZM12 16c-2.19 0-3.97-1.77-4-3.95l.04-.33q.735.27 1.5.27c1.11 0 2.21-.42 3.13-1.25.96-.86 2.13-.97 3.15-.33l.18 1.63a4.01 4.01 0 0 1-4 3.95Z"></path>
        </svg>

        <svg className="absolute top-28 right-24 w-8 h-8 text-zinc-900/[0.08] -rotate-12 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 4h-2V2h-2v2H9V2H7v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2M5 20V8h14V6v14z"></path>
          <path d="m12.22 11.14-.22.22-.22-.22c-.86-.86-2.23-.86-3.1 0-.86.86-.86 2.21 0 3.07L12 17.5l3.32-3.29c.86-.86.86-2.21 0-3.07-.87-.86-2.23-.86-3.1 0"></path>
        </svg>

        <svg className="absolute bottom-24 left-20 w-8 h-8 text-zinc-900/[0.08] rotate-45 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3 13h1v7c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-7h1c.4 0 .77-.24.92-.62.15-.37.07-.8-.22-1.09l-8.99-9a.996.996 0 0 0-1.41 0l-9.01 9c-.29.29-.37.72-.22 1.09s.52.62.92.62Zm9-8.59 6 6V20H6v-9.59z"></path>
          <path d="m8.59 14.65.06.06L12 18l3.35-3.29c.85-.82.87-2.16.06-3.01l-.06-.06c-.87-.86-2.26-.86-3.12 0l-.22.22-.22-.22c-.87-.86-2.26-.86-3.12 0-.85.82-.87 2.16-.06 3.01Z"></path>
        </svg>

        <svg className="absolute bottom-24 right-20 w-8 h-8 text-zinc-900/[0.08] -rotate-45 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 12c0-5.51-4.49-10-10-10S2 6.49 2 12s4.49 10 10 10h10v-2h-4.03c2.44-1.83 4.03-4.73 4.03-8M4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8-8-3.59-8-8"></path>
          <path d="M12 6a2 2 0 1 0 0 4 2 2 0 1 0 0-4m0 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4m4-4a2 2 0 1 0 0 4 2 2 0 1 0 0-4m-8 0a2 2 0 1 0 0 4 2 2 0 1 0 0-4"></path>
        </svg>

        <div className="flex flex-col items-center gap-3 z-10">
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
