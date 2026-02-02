# 🗄️ Web-IA (Windows 95 x AI)

**Web-IA** es un experimento de diseño y tecnología que fusiona la icónica interfaz de usuario de **Windows 95** con las capacidades avanzadas de la **Inteligencia Artificial de 2026**.

Este proyecto recrea un entorno de escritorio completo donde los componentes clásicos (ventanas, barra de tareas, iconos) interactúan con un núcleo inteligente basado en Google Gemini.

---

## 🚀 Características principales

- 🖥️ **Desktop Retrofuturista**: Interfaz pixel-perfect basada en el diseño original de Microsoft de 1995.
- 🤖 **IA Terminal**: Un chat integrado que simula una terminal de SO antiguo pero con potencia de lenguaje natural moderna.
- 🪟 **Gestión de Ventanas**: Sistema nativo de arrastre, redimensionado, minimización y foco.
- ⚡ **Stack Moderno**: Construido sobre **Next.js 14**, **Tailwind CSS** y **Google Gemini API**.

---

## 🛠️ Instalación y Uso

### Requisitos previos
- Node.js 18+ instalado.
- Una API Key de Google Gemini (configurada en el archivo `.env`).

### Pasos
1. Clona el repositorio:
   ```bash
   git clone [url-del-repo]
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura las variables de entorno:
   Crea un archivo `.env` en la raíz con tu API Key:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=tu_clave_aqui
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Accede a `http://localhost:3000`.

---

## 📂 Estructura del Proyecto

- `/src/components`: Componentes del sistema operativo (Desktop, Windows, Chat, Taskbar).
- `/src/app`: Rutas y lógica principal de Next.js.
- `/public`: Assets, fuentes retro e iconos.

---

## 📝 Licencia
Este proyecto es de código abierto. Creado con nostalgia por **Fran Bermejo**.

---
> *"Disfrute de su estancia en el pasado... del futuro."*