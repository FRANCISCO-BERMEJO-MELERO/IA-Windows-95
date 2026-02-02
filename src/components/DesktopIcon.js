'use client'

import React from 'react';

export default function DesktopIcon({ title, icon, onOpen }) {
  return (
    <div
      className="w-[80px] flex flex-col items-center gap-1 group cursor-default select-none"
      onDoubleClick={onOpen}
    >
      <div className="w-10 h-10 flex items-center justify-center text-3xl group-active:opacity-70">
        {icon}
      </div>
      <span className="text-white text-[11px] font-normal leading-tight text-center px-1 group-hover:bg-[#000080] group-hover:border group-hover:border-dotted border-white">
        {title}
      </span>
    </div>
  );
}
