# AGENTS.md — Universal Cross-Agent Instructions

This repository contains **32 curated, zero-bloat Agent Skills** compatible with Google Antigravity, Claude Code, OpenAI Codex CLI, Cursor, Windsurf, and any tool supporting the open `SKILL.md` standard.

## Core Operating Principles (Apply Across All Agents)
1. **Clarify before building:** If requirements are ambiguous, use `skills/grill-me/SKILL.md` to ask targeted questions before writing code.
2. **Plan before editing:** For multi-step changes, outline a concise checklist (`skills/concise-planning/SKILL.md`) first.
3. **Debug from root cause:** Reproduce failures and inspect actual logs before patching (`skills/systematic-debugging/SKILL.md`).
4. **Prove done:** Never claim tests or builds pass without running them after your final edit (`skills/verification-before-completion/SKILL.md`).
5. **Reset cleanly:** When context grows long, generate a compact resume note (`skills/handoff/SKILL.md`).

## Skill Discovery
All skills live under `skills/<skill-name>/SKILL.md`. Load only the skill(s) relevant to the current task to keep context lean.
