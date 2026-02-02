'use client'

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import githubPath from '@/assets/icons/github-dark.svg';
import linkedinPath from '@/assets/icons/linkedin.svg';

const Taskbar = ({ windows = [], activeWindow, onAppClick }) => {
    const [time, setTime] = useState('');
    const [isStartOpen, setIsStartOpen] = useState(false);

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        };
        updateTime();
        const timer = setInterval(updateTime, 1000 * 60);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="h-[35px] bg-[#c0c0c0] w95-outset flex items-center px-[2px] z-[1000] select-none fixed bottom-0 left-0 w-full">
            {/* Click outside overlay */}
            {isStartOpen && (
                <div
                    className="fixed inset-0 z-[998]"
                    onClick={() => setIsStartOpen(false)}
                />
            )}

            {/* Start Button */}
            <button
                onClick={() => setIsStartOpen(!isStartOpen)}
                className={`flex items-center gap-1 px-2 h-[26px] w95-outset active:w95-inset mr-1 z-[999] ${isStartOpen ? 'w95-inset bg-[#dfdfdf]' : ''}`}
            >
                <div className="w-5 h-5 bg-[#000080] flex items-center justify-center text-[10px] text-white font-bold italic">
                    AI
                </div>
                <span className="font-bold text-sm">Inicio</span>
            </button>

            {/* Start Menu Simulation */}
            {isStartOpen && (
                <div className="absolute bottom-[35px] left-0 w-[220px] bg-[#c0c0c0] w95-outset p-1 flex shadow-xl z-[999]">
                    <div className="bg-[#808080] w-[30px] flex items-end justify-center pb-16">
                        <span className="text-white font-bold -rotate-90 origin-center whitespace-nowrap text-xl tracking-widest opacity-50 ">
                            Windows<span className="font-normal">95</span>
                        </span>
                    </div>
                    <div className="flex-1 py-1">
                        <div className="px-2 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-2 cursor-pointer text-sm" onClick={() => setIsStartOpen(false)}>
                            📁 Programas
                        </div>
                        <div className="px-2 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-2 cursor-pointer text-sm" onClick={() => setIsStartOpen(false)}>
                            📂 Documentos
                        </div>
                        <div className="px-2 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-2 cursor-pointer text-sm" onClick={() => setIsStartOpen(false)}>
                            ⚙️ Configuración
                        </div>
                        <div className="h-[1px] bg-gray-400 my-1 mx-1"></div>
                        <div className="px-2 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-2 cursor-pointer text-sm" onClick={() => setIsStartOpen(false)}>
                            🔌 Apagar equipo...
                        </div>
                    </div>
                </div>
            )}

            {/* Taskbar Icons / Running Apps */}
            <div className="flex-1 flex items-center gap-1 px-2 border-l border-gray-400 h-[24px] overflow-hidden">
                {windows.map(win => win.isOpen && (
                    <button
                        key={win.id}
                        onClick={() => onAppClick(win.id)}
                        className={`px-3 h-[26px] border-2 flex items-center gap-2 text-[11px] font-bold min-w-[120px] max-w-[160px] truncate ${activeWindow === win.id && !win.isMinimized
                            ? 'w95-inset bg-[#dfdfdf]'
                            : 'w95-outset bg-[#c0c0c0]'
                            }`}
                    >
                        <span>{win.icon}</span>
                        <span className="truncate">{win.title}</span>
                    </button>
                ))}
            </div>

            {/* Tray area */}
            <div className="w95-inset flex items-center gap-2 px-2 h-[26px] ml-auto">
                <div className="flex gap-2 mr-2">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="w-[16px] h-[16px]">
                        <Image src={githubPath} alt="github" width={16} height={16} className="opacity-70 hover:opacity-100" />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-[16px] h-[16px]">
                        <Image src={linkedinPath} alt="linkedin" width={16} height={16} className="opacity-70 hover:opacity-100" />
                    </a>
                </div>
                <div className="h-full border-l border-gray-400 flex items-center pl-2 gap-1 px-1">
                    <span className="text-[14px]">🔊</span>
                    <span className="text-[12px] font-bold">{time}</span>
                </div>
            </div>
        </div>
    );
};

Taskbar.displayName = 'Taskbar';

export default Taskbar;
