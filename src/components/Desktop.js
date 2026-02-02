'use client'
import React, { useState } from 'react';
import DesktopIcon from './DesktopIcon';
import Window from './Window';
import ChatWindow from './ChatWindow';
import Taskbar from './Taskbar';

export default function Desktop() {
  const [windows, setWindows] = useState([
    { id: 'chat', title: 'IA_CHAT_TERMINAL.EXE', isOpen: true, isMinimized: false, icon: '🤖' },
    { id: 'readme', title: 'README.TXT', isOpen: false, isMinimized: false, icon: '📄' }
  ]);
  const [activeWindow, setActiveWindow] = useState('readme');

  const openApp = (id) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isOpen: true, isMinimized: false } : w
    ));
    setActiveWindow(id);
  };

  const closeApp = (id) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isOpen: false } : w
    ));
  };

  const minimizeApp = (id) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isMinimized: true } : w
    ));
  };

  const focusApp = (id) => {
    setActiveWindow(id);
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isMinimized: false } : w
    ));
  };

  return (
    <div className="relative w-full h-screen bg-[#008080] overflow-hidden flex flex-col">
      {/* Desktop Area */}
      <div className="flex-1 relative p-6 overflow-hidden">

        {/* Icons Grid */}
        <div className="grid grid-cols-1 gap-8 w-fit pointer-events-auto">
          <DesktopIcon
            title="README.TXT"
            icon="📄"
            onOpen={() => openApp('readme')}
          />
          <DesktopIcon
            title="AI Terminal"
            icon="🤖"
            onOpen={() => openApp('chat')}
          />
        </div>

        {/* Windows Rendering */}
        {windows.map(win => win.isOpen && !win.isMinimized && (
          <Window
            key={win.id}
            id={win.id}
            title={win.title}
            isActive={activeWindow === win.id}
            onFocus={focusApp}
            onClose={closeApp}
            onMinimize={minimizeApp}
            defaultSize={win.id === 'chat' ? { width: 650, height: 550 } : { width: 450, height: 500 }}
            defaultPosition={undefined}
          >
            {win.id === 'chat' && <ChatWindow />}
            {win.id === 'readme' && (
              <div className="p-6 font-mono text-sm h-full flex flex-col gap-4 text-black bg-white selection:bg-[#000080] selection:text-white overflow-auto whitespace-pre-wrap">
                <div className="border-b-2 border-black pb-2 mb-2 font-bold text-center">
                  *** SISTEMA OPERATIVO WEB-IA [Versión 19.95.2026] ***
                </div>
                <p>Francisco Bermejo 2026</p>

                <div className="mt-4 font-bold underline">AVISO DE INSTALACIÓN:</div>
                <p>El sistema se ha inicializado correctamente. Este entorno simula una estación de trabajo clásica potenciada por núcleos de inteligencia artificial modernos.</p>

                <div className="mt-4 font-bold underline">GUÍA RÁPIDA:</div>
                <ul className="list-disc ml-5 flex flex-col gap-2">
                  <li>Use <span className="font-bold">&apos;AI Terminal&apos;</span> para interactuar con el núcleo del sistema mediante lenguaje natural.</li>
                  <li>Las ventanas se pueden mover arrastrando la barra de título y redimensionar desde los bordes.</li>
                  <li>No olvide cerrar las aplicaciones al terminar para liberar memoria virtual convencional.</li>
                </ul>

                <div className="mt-6 p-2 border-2 border-dotted border-gray-400 bg-gray-50 italic">
                  ADVERTENCIA: No apague el sistema mientras el cursor esté en estado de espera.
                </div>

                <p className="mt-auto text-center pt-4 border-top border-gray-200">
                  Disfrute de su estancia en el pasado... del futuro.
                </p>
                <p className="text-[10px] text-gray-400 text-right uppercase">ID_SESION: {Math.random().toString(36).substring(7).toUpperCase()}</p>
              </div>
            )}
          </Window>
        ))}

      </div>

      {/* Taskbar Integration - Direct Rendering */}
      <Taskbar
        windows={windows}
        activeWindow={activeWindow}
        onAppClick={focusApp}
      />
    </div>
  );
}
