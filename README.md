# qubeshort-studio

> **Public Open-Source Repository (MIT)** — Local Next.js WebStudio for **Qubeshort** (*"We don't generate videos. We build them."*).

## Overview

`qubeshort-studio` is a local-first Next.js 15 studio UI that runs **your own local coding agent** (**Antigravity**, **Claude Code CLI**, or **OpenAI Codex CLI**) without requiring server-side AI API keys. It connects to **`qubeshort-controller`** to browse community **Asset Vault** items (`.glb`, 2D rigs, textures, SFX) and **Self-Learning Brain** rules/patterns, while rendering videos locally via Remotion & Qubeshort Engine.

## Architecture

```
Local Machine (Zero AI API Cost on Server)
  ├── qubeshort-studio (Next.js @ localhost:3456)
  ├── Local Agent CLI (Antigravity / Claude Code / Codex)
  └── @qubeshort/mcp  <--->  qubeshort-controller (Community Brain & Asset Vault)
```

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3456`. Set `NEXT_PUBLIC_CONTROLLER_URL` in `.env.local` to point to your `qubeshort-controller` instance (defaults to `http://localhost:4040`).

## Repository Visibility

- **Visibility:** `Public` (MIT License)
- **GitHub:** `https://github.com/Asadaaaaa/qubeshort-studio`
- **Description:** `Open-source local Next.js WebStudio for Qubeshort — runs local Antigravity, Claude Code, or Codex agents with Community Brain & Asset Vault.`
