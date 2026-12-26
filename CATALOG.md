# Curated Agent Skills Catalog

> **Zero-bloat, high-signal skills** that actually improve coding agents — no 1,000-file dumps, no duplicate workflows.  
> Built on the open **`SKILL.md` Agent Skills standard** so every skill works across **Google Antigravity, Claude Code, OpenAI Codex / ChatGPT, Cursor, Windsurf, and other vibe-coding agents**.

---

## Cross-Agent Compatibility

Every skill in this catalog uses a single portable structure:

```text
<skill-name>/
├── SKILL.md          # YAML frontmatter (name, description) + concise instructions
├── scripts/          # Optional helper scripts
└── references/       # Optional deep-dive docs loaded only when needed
```

### Where each agent loads skills from

| Agent / Tool | Global Skills Path | Project-Level Path | Notes |
| :--- | :--- | :--- | :--- |
| **Google Antigravity** | `~/.gemini/config/skills/` | `.gemini/skills/` | Auto-discovers `SKILL.md` |
| **Claude Code** | `~/.claude/skills/` | `.claude/skills/` | Native `SKILL.md` support |
| **OpenAI Codex CLI** | `~/.codex/skills/` | `.agents/skills/` | Native `SKILL.md` support |
| **Cursor** | `~/.cursor/skills/` | `.cursor/skills/` | Also reads `.agents/skills/` |
| **Windsurf / Cline / Roo** | — | `.agents/skills/` or rules | Can reference `SKILL.md` directly |
| **ChatGPT / Lovable / Bolt / v0** | Paste `SKILL.md` | `AGENTS.md` / System Prompt | Paste skill body into Custom Instructions or `AGENTS.md` |

> **Tip:** Keep one canonical `.agents/skills/` folder and symlink (or copy via a CLI installer) into `~/.gemini/config/skills/`, `~/.claude/skills/`, `~/.codex/skills/`, and `~/.cursor/skills/` so all your agents share the exact same skills.

---

## Curated Skills (33 High-Signal Skills)

### 1. Core Agent Workflow & Reliability (10)
*These have the biggest impact on agent accuracy, regardless of language or framework.*

| Skill | What It Fixes / Enforces | Best Trigger |
| :--- | :--- | :--- |
| `grill-me` | Interviews you with sharp questions to uncover edge cases *before* writing any code. | New features, ambiguous prompts |
| `evidence-first-reasoning` | Prevents unsupported claims, sycophantic flip-flopping, skipped research, and fake testing labels. | Factual answers, evaluations, research |
| `careful` | Pauses and asks confirmation before destructive commands (`rm -rf`, `DROP TABLE`, `--force`, hard reset). | Terminal mutations, prod ops |
| `systematic-debugging` | Stops agents from guessing fixes; forces root-cause reproduction first. | Bug reports, failing tests, stack traces |
| `verification-before-completion` | Blocks agents from claiming "done" or "tests pass" without running checks after the final edit. | Before any completion claim |
| `concise-planning` | Generates a tight, atomic checklist before writing code on multi-step tasks. | New features, refactors |
| `handoff` | Packages session state, modified files, and next steps into a compact prompt for a fresh chat. | Long sessions, tool switching |
| `test-driven-development` | Enforces RED → GREEN → REFACTOR test-first discipline. | Feature implementation, bugfixes |
| `subagent-driven-development` | Splits independent tasks across parallel subagents with clean handoffs. | Multi-module builds |
| `skill-creator` | Guides authoring clean, token-efficient `SKILL.md` files with strong triggers. | Creating or improving skills |

---

### 2. Frontend, UI & Design (5)
*Prevents generic "AI slop" layouts and enforces modern React/Next.js/Tailwind patterns.*

| Skill | What It Fixes / Enforces | Best Trigger |
| :--- | :--- | :--- |
| `frontend-design` | Strong visual hierarchy, typography, spacing, and intentional aesthetics. | Landing pages, dashboards, UIs |
| `ui-ux-pro-max` | Color palettes, font pairings, accessibility, and UX review checklists. | Design systems, UX audits |
| `react-best-practices` | Eliminates waterfalls, unnecessary re-renders, and bundle bloat. | React / Next.js performance |
| `nextjs-best-practices` | Server vs. Client Components, App Router caching, and data-fetching patterns. | Next.js App Router apps |
| `tailwind-patterns` | Tailwind v4 CSS-first tokens, responsive grids, and container queries. | Styling & component libraries |

---

### 3. Backend, Languages & Data (5)
*Focused, modern idioms without overlapping fluff.*

| Skill | What It Fixes / Enforces | Best Trigger |
| :--- | :--- | :--- |
| `typescript-pro` | Strict typing, discriminated unions, generics, and type-safe APIs. | TypeScript architecture |
| `python-pro` | Python 3.12+, `uv`, `ruff`, `pydantic`, async patterns, and FastAPI. | Modern Python services |
| `database` | Schema design, migrations, indexing, and SQL/NoSQL query optimization. | Database & ORM work |
| `docker-expert` | Multi-stage builds, small images, Compose, and container security. | Dockerfiles & containers |
| `mcp-builder` | Designing clean Model Context Protocol servers and tool schemas. | Building custom AI tools/MCPs |

---

### 4. Testing & Browser Automation (2)

| Skill | What It Fixes / Enforces | Best Trigger |
| :--- | :--- | :--- |
| `webapp-testing` | Playwright scripts for E2E verification, console/network checks, and screenshots. | Verifying local web apps |
| `browser-automation` | Reliable selectors, wait strategies, and flake-free browser scripts. | Scraping & automated flows |

---

### 5. Git, GitHub & Shell Reliability (7)

| Skill | What It Fixes / Enforces | Best Trigger |
| :--- | :--- | :--- |
| `review` | Staff-engineer pre-landing diff audit for bugs, security gaps, and missing edge-case tests. | Before committing or opening a PR |
| `ship` | Pre-merge checklist: diff/secret scan, post-edit test verification, and evidence-backed PR summary. | Merging or shipping a branch |
| `github` | `gh` CLI workflows for PRs, issues, Actions logs, and API queries. | GitHub operations |
| `address-github-comments` | Pulls PR review comments via `gh`, fixes them cleanly, and resolves threads. | PR review cycles |
| `git-advanced-workflows` | Safe rebasing, bisect, cherry-pick, and history recovery. | Complex git operations |
| `powershell-windows` | Prevents Windows PowerShell quoting, pipe, and operator syntax bugs. | Windows terminal tasks |
| `windows-shell-reliability` | Handles Windows paths, UTF-8 encoding, and binary/CLI quirks reliably. | Cross-platform / Windows dev |

---

### 6. Research & Documentation (4)

| Skill | What It Fixes / Enforces | Best Trigger |
| :--- | :--- | :--- |
| `deep-research` | Runs autonomous multi-step research & cited reports (requires `GEMINI_API_KEY` for `scripts/research.py`). | Market analysis, deep technical comparisons |
| `search-specialist` | Structured web search queries, source triangulation, and fact-checking. | Fast web research & docs lookup |
| `generative_ui` | Interactive HTML/diagram visualizations for explanations and data. | Architecture diagrams, visual walkthroughs |
| `human-writer` | Cuts AI clichés, hype, and robotic phrasing from posts, docs, GitHub replies, and chat. | Drafting posts, READMEs, replies |

---

## Recommended Starter Bundles

To make installation effortless (similar to `bundles.json` in `rmyndharis/antigravity-skills`):

* **`core`** *(6 skills)* — `systematic-debugging`, `verification-before-completion`, `concise-planning`, `test-driven-development`, `github`, `skill-creator`
* **`fullstack-web`** *(11 skills)* — `core` + `frontend-design`, `react-best-practices`, `nextjs-best-practices`, `tailwind-patterns`, `typescript-pro`
* **`python-backend`** *(9 skills)* — `core` + `python-pro`, `database`, `docker-expert`
* **`windows-dev`** *(8 skills)* — `core` + `powershell-windows`, `windows-shell-reliability`
* **`research`** *(3 skills)* — `deep-research`, `search-specialist`, `generative_ui`

---

## Rules for Keeping This Repo High-Signal
1. **One skill per job** — never include two skills that solve the same problem.
2. **Keep `SKILL.md` lean** — concise instructions + examples so agents don't waste context tokens.
3. **Every skill must be agent-agnostic** — avoid hardcoding one vendor's proprietary paths inside skill instructions unless clearly marked optional.
