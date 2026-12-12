# Contributing

We keep this repository **intentionally small and zero-bloat**.

## Rules for Adding or Updating a Skill
1. **No duplicates:** Check [CATALOG.md](./CATALOG.md) first. If an existing skill already covers the job, improve that skill instead of adding a competing one.
2. **Agent-agnostic:** Do not hardcode vendor-specific paths unless clearly marked optional.
3. **Valid `SKILL.md`:** Every skill in `skills/<name>/SKILL.md` must have YAML frontmatter with `name` and `description`.
4. **Keep it lean:** Prefer crisp rules, checklists, and examples over walls of prose.
5. **Update `CATALOG.md` (and `bundles.json` if applicable).**

## Local Validation
Before opening a Pull Request, run:
```bash
node scripts/validate-skills.mjs
```
