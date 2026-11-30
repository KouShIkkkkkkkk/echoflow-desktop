# EchoFlow Desktop (Windows & Cross-Platform)

Voice-first AI dictation for Windows and desktop apps with sub-800ms latency, native text injection, and full support for colloquial Bengaluru Kanglish, Hindi, and Indian English code-switching.

## Features
- **System-Wide Floating Pill**: Always available floating matte pill styled in pure monochrome aesthetic.
- **Global Hotkey**: Press `Alt + Space` (or click the mic) from *any* app (Chrome, Word, Slack, WhatsApp Web, Notion, VS Code) to start/stop speaking.
- **Cancel Discard**: Hit `Escape` or click the red `✕` to instantly discard speech without pasting.
- **Native Text Auto-Injection**: On Windows, simulates active window paste via native PowerShell `WScript.Shell.SendKeys('^v')` with zero external native DLL dependencies.
- **Reddit Kannada & Vernacular Engine**: Pre-tuned Gemini Flash model trained on colloquial Kanglish (*"Ondu kelsa maadi"*, *"Swalpa wait maadi"*, *"Call madtini"*, etc.).

## Quick Start (Development)
```bash
npm install
npm start
```

## How to Build the Windows Installer (`.exe`)
To build the Windows installer (`.exe`) and portable standalone executable:
```bash
npm run build:win
```
The output will be generated inside the `dist/` directory:
- `EchoFlow Setup 1.0.0.exe` (Standard Windows Installer)
- `EchoFlow 1.0.0.exe` (Portable Single-File Executable)
