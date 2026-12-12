#!/usr/bin/env bash
set -euo pipefail

AGENT="${1:-antigravity}"
BUNDLE="${2:-all}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"
SKILLS_SRC="$REPO_ROOT/skills"

install_to() {
  local dest="$1"
  mkdir -p "$dest"
  local count=0
  if [ "$BUNDLE" = "all" ]; then
    for dir in "$SKILLS_SRC"/*/; do
      local name
      name="$(basename "$dir")"
      rm -rf "$dest/$name"
      cp -R "$dir" "$dest/$name"
      count=$((count + 1))
    done
  else
    local skills
    skills=$(node -e "const b=require('$REPO_ROOT/bundles.json').bundles['$BUNDLE']; if(!b){process.exit(1)} console.log(b.skills.join(' '))")
    for name in $skills; do
      rm -rf "$dest/$name"
      cp -R "$SKILLS_SRC/$name" "$dest/$name"
      count=$((count + 1))
    done
  fi
  echo "Installed $count skills to $dest"
}

case "$AGENT" in
  antigravity) install_to "$HOME/.gemini/config/skills" ;;
  claude)      install_to "$HOME/.claude/skills" ;;
  codex)       install_to "$HOME/.codex/skills" ;;
  cursor)      install_to "$HOME/.cursor/skills" ;;
  project)     install_to "$PWD/.agents/skills" ;;
  all)
    install_to "$HOME/.gemini/config/skills"
    install_to "$HOME/.claude/skills"
    install_to "$HOME/.codex/skills"
    install_to "$HOME/.cursor/skills"
    ;;
  *)
    echo "Usage: $0 [antigravity|claude|codex|cursor|project|all] [all|core|fullstack-web|python-backend|windows-dev|research]"
    exit 1
    ;;
esac
