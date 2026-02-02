'use client'

import React, { useState, useRef, useEffect } from 'react';

export default function Window({
  id,
  title,
  children,
  onClose,
  onMinimize,
  isActive,
  onFocus,
  defaultPosition,
  defaultSize = { width: 500, height: 400 }
}) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(defaultSize);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const resizeStartSize = useRef({ width: 0, height: 0, x: 0, y: 0 });
  const windowRef = useRef(null);

  // Initial centering logic
  useEffect(() => {
    if (defaultPosition) {
      setPosition(defaultPosition);
    } else {
      const x = (window.innerWidth / 2) - (size.width / 2);
      const y = (window.innerHeight / 2) - (size.height / 2) - 20; // Slight offset for taskbar
      setPosition({ x: Math.max(0, x), y: Math.max(0, y) });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleMouseDown = (e) => {
    if (e.target.closest('.title-controls')) return;
    if (e.button !== 0) return; // Only left click
    onFocus(id);
    setIsDragging(true);
    dragStartPos.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
  };

  const handleResizeMouseDown = (e) => {
    e.stopPropagation();
    e.preventDefault();
    onFocus(id);
    setIsResizing(true);
    resizeStartSize.current = {
      width: size.width,
      height: size.height,
      x: e.clientX,
      y: e.clientY
    };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        setPosition({
          x: e.clientX - dragStartPos.current.x,
          y: e.clientY - dragStartPos.current.y
        });
      } else if (isResizing) {
        const deltaX = e.clientX - resizeStartSize.current.x;
        const deltaY = e.clientY - resizeStartSize.current.y;
        setSize({
          width: Math.max(300, resizeStartSize.current.width + deltaX),
          height: Math.max(200, resizeStartSize.current.height + deltaY)
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing]);

  return (
    <div
      ref={windowRef}
      className={`absolute bg-[#c0c0c0] w95-outset p-[2px] flex flex-col shadow-2xl ${isActive ? 'z-50' : 'z-10'}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        userSelect: (isDragging || isResizing) ? 'none' : 'auto'
      }}
      onClick={() => onFocus(id)}
    >
      {/* Title Bar */}
      <div
        onMouseDown={handleMouseDown}
        className={`flex justify-between items-center p-1 cursor-default select-none ${isActive ? 'bg-[#000080]' : 'bg-[#808080]'}`}
      >
        <div className="flex items-center gap-2 ml-1">
          <span className="text-white font-bold text-xs tracking-wider" style={{ textShadow: isActive ? '1px 1px #000' : 'none' }}>
            {title}
          </span>
        </div>
        <div className="flex gap-1 title-controls" onMouseDown={(e) => e.stopPropagation()}>
          <button
            onClick={() => onMinimize(id)}
            className="w-4 h-4 bg-[#c0c0c0] w95-outset flex items-end justify-center text-[10px] font-bold active:w95-inset pb-[1px]"
          >
            _
          </button>
          <button
            className="w-4 h-4 bg-[#c0c0c0] w95-outset flex items-center justify-center text-[10px] font-bold active:w95-inset"
          >
            🔲
          </button>
          <button
            onClick={() => onClose(id)}
            className="w-4 h-4 bg-[#c0c0c0] w95-outset flex items-center justify-center text-[10px] font-bold active:w95-inset ml-1"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {children}
      </div>

      {/* Resize Handle */}
      <div
        onMouseDown={handleResizeMouseDown}
        className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize z-[60] flex items-end justify-end p-[1px]"
      >
        <div className="w-full h-full border-r-[2px] border-b-[2px] border-gray-600 opacity-50"></div>
      </div>
    </div>
  );
}
