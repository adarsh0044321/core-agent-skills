# Core Agent Skills — Zero-Bloat, High-Signal Skills for Every Coding Agent

[![Validate Skills](https://github.com/adarsh0044321/core-agent-skills/actions/workflows/validate.yml/badge.svg)](https://github.com/adarsh0044321/core-agent-skills/actions/workflows/validate.yml)
[![skills.sh](https://skills.sh/b/adarsh0044321/core-agent-skills)](https://skills.sh/adarsh0044321/core-agent-skills)

> **Stop drowning your AI agent in 1,400+ redundant markdown files.**  
> **33 curated, non-overlapping skills** built on the open `SKILL.md` standard — ready for **Google Antigravity, Claude Code, OpenAI Codex CLI, Cursor, Windsurf, and ChatGPT / vibe-coding tools**.

---

## Why This Repo Exists

Most skill vaults dump hundreds of overlapping prompts (`planning-1`, `planning-2`, `ui-1`, `ui-2`, `ui-3`) that bloat context and confuse skill triggering.

This repository keeps **only the 33 high-signal skills** that prompt engineers and vibe coders rely on to prevent bad code:
- **`grill-me`** — forces the agent to interview you on edge cases *before* writing code.
- **`evidence-first-reasoning`** — stops unsupported claims, sycophantic flip-flopping, and fake verification.
- **`careful`** — pauses before destructive commands (`rm -rf`, `DROP TABLE`, `--force`, hard reset).
- **`review` & `ship`** — pre-landing diff audit + secret/test/build shipping checklist.
- **`verification-before-completion`** — blocks "tests pass / done" claims without running real checks.
- **`systematic-debugging`** — stops trial-and-error guessing; enforces root-cause isolation.
- **`handoff`** — packs long session state into a clean, low-token resume prompt.
- **Anti-AI-slop UI + Stack guardrails** — `frontend-design`, `ui-ux-pro-max`, `react-best-practices`, `nextjs-best-practices`, `typescript-pro`, `python-pro`, `powershell-windows`.

See [CATALOG.md](./CATALOG.md) for the full list of all 33 skills and cross-agent paths.

### Before vs. After

| Without Core Skills | With `core-agent-skills` |
| :--- | :--- |
| Agent guesses ambiguous requirements and writes 400 lines of the wrong feature | **`grill-me`** asks 6–10 sharp questions *first* so the first build hits the target |
| Agent says *"All tests should pass now!"* without running anything | **`verification-before-completion`** forces real test/build output before claiming done |
| Long chat degrades into loops and forgotten constraints | **`handoff`** packs verified state into a <400-word prompt for a clean restart |

---

## Quick Install

### Option 1: Via `skills.sh` (Recommended — Works Everywhere)
```bash
npx skills add adarsh0044321/core-agent-skills
```

### Option 2: Windows (PowerShell)
```powershell
git clone --depth 1 https://github.com/adarsh0044321/core-agent-skills.git
cd core-agent-skills

# Install all 33 skills to Antigravity (or: claude, codex, cursor, project, all)
.\scripts\install.ps1 -Agent antigravity -Bundle all

# Or install only a specific bundle (core, fullstack-web, python-backend, windows-dev, research, power-tools)
.\scripts\install.ps1 -Agent all -Bundle core
```

### Option 3: macOS / Linux
```bash
git clone --depth 1 https://github.com/adarsh0044321/core-agent-skills.git
cd core-agent-skills
bash scripts/install.sh antigravity all
```

### Option 4: ChatGPT / Lovable / Bolt / v0
Copy `AGENTS.md` (or any individual `skills/<name>/SKILL.md`) into your project's Custom Instructions or `AGENTS.md` file.

---

## Starter Bundles ([`bundles.json`](./bundles.json))

| Bundle | Skills | Best For |
| :--- | :--- | :--- |
| `core` | 12 | Any project (`grill-me`, `evidence-first-reasoning`, `careful`, `concise-planning`, `systematic-debugging`, `test-driven-development`, `review`, `verification-before-completion`, `ship`, `handoff`, `github`, `skill-creator`) |
| `fullstack-web` | 12 | React / Next.js / TypeScript / Tailwind + UI craft |
| `python-backend` | 8 | Python 3.12+ / FastAPI / Databases / Docker |
| `windows-dev` | 6 | Windows PowerShell & shell reliability |
| `research` | 4 | `deep-research`, `search-specialist`, `generative_ui`, `human-writer` |
| `power-tools` | 5 | `address-github-comments`, `browser-automation`, `git-advanced-workflows`, `mcp-builder`, `subagent-driven-development` |

---

## Contributing & Validation

All skills are validated in CI via:
```bash
node scripts/validate-skills.mjs
```
See [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a PR.

---

*If this curated pack saves you from AI slop or broken builds, consider giving the repo a star!*
