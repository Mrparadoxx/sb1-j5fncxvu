#!/usr/bin/env bash
set -euo pipefail

# ─────────────────────────────────────────────────────────────────────────────
#  Ruflo — RB-WEB-UI installer
#  Usage: curl -fsSL https://cdn.jsdelivr.net/gh/ruvnet/ruflo@main/scripts/install.sh | bash
# ─────────────────────────────────────────────────────────────────────────────

REPO_URL="https://github.com/Mrparadoxx/rb-web-ui.git"
INSTALL_DIR="${RUFLO_DIR:-$HOME/rb-web-ui}"
NODE_MIN_MAJOR=18
BOLD="\033[1m"
DIM="\033[2m"
GREEN="\033[32m"
YELLOW="\033[33m"
RED="\033[31m"
CYAN="\033[36m"
RESET="\033[0m"

# ── helpers ──────────────────────────────────────────────────────────────────

info()    { printf "${CYAN}  →${RESET} %s\n" "$*"; }
success() { printf "${GREEN}  ✓${RESET} %s\n" "$*"; }
warn()    { printf "${YELLOW}  ⚠${RESET} %s\n" "$*"; }
die()     { printf "${RED}  ✗${RESET} %s\n" "$*" >&2; exit 1; }
step()    { printf "\n${BOLD}%s${RESET}\n" "$*"; }

require_cmd() {
  command -v "$1" &>/dev/null || die "'$1' is required but not installed. $2"
}

# ── banner ───────────────────────────────────────────────────────────────────

printf "\n"
printf "${BOLD}${CYAN}"
printf "  ██████╗ ██╗   ██╗███████╗██╗      ██████╗ \n"
printf "  ██╔══██╗██║   ██║██╔════╝██║     ██╔═══██╗\n"
printf "  ██████╔╝██║   ██║█████╗  ██║     ██║   ██║\n"
printf "  ██╔══██╗██║   ██║██╔══╝  ██║     ██║   ██║\n"
printf "  ██║  ██║╚██████╔╝██║     ███████╗╚██████╔╝\n"
printf "  ╚═╝  ╚═╝ ╚═════╝ ╚═╝     ╚══════╝ ╚═════╝ \n"
printf "${RESET}"
printf "  ${DIM}RB-WEB-UI installer — powered by Ruflo${RESET}\n\n"

# ── preflight checks ─────────────────────────────────────────────────────────

step "Checking prerequisites"

require_cmd git  "Install git: https://git-scm.com/downloads"
require_cmd node "Install Node.js ≥ ${NODE_MIN_MAJOR}: https://nodejs.org"
require_cmd npm  "Install Node.js ≥ ${NODE_MIN_MAJOR}: https://nodejs.org"

NODE_MAJOR="$(node -e 'process.stdout.write(String(process.versions.node.split(".")[0]))')"
if [[ "$NODE_MAJOR" -lt "$NODE_MIN_MAJOR" ]]; then
  die "Node.js ${NODE_MIN_MAJOR}+ required (found $(node --version)). Please upgrade."
fi

success "git   $(git --version | awk '{print $3}')"
success "node  $(node --version)"
success "npm   $(npm --version)"

# ── clone / update ───────────────────────────────────────────────────────────

step "Setting up repository"

if [[ -d "$INSTALL_DIR/.git" ]]; then
  warn "Directory already exists — pulling latest changes"
  git -C "$INSTALL_DIR" fetch --quiet origin
  git -C "$INSTALL_DIR" reset --quiet --hard origin/main
  success "Repository updated at $INSTALL_DIR"
else
  info "Cloning into $INSTALL_DIR …"
  git clone --quiet --depth=1 "$REPO_URL" "$INSTALL_DIR"
  success "Repository cloned"
fi

cd "$INSTALL_DIR"

# ── environment ──────────────────────────────────────────────────────────────

step "Configuring environment"

ENV_FILE="$INSTALL_DIR/.env"

if [[ ! -f "$ENV_FILE" ]]; then
  cat > "$ENV_FILE" <<'ENV'
# Supabase — fill in your project credentials
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
ENV
  success "Created .env (fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY)"
else
  info ".env already present — skipping"
fi

# ── dependencies ─────────────────────────────────────────────────────────────

step "Installing dependencies"

npm install --prefer-offline --no-audit --no-fund --loglevel=error
success "Dependencies installed"

# ── build ────────────────────────────────────────────────────────────────────

step "Building production bundle"

npm run build --if-present
success "Build complete → dist/"

# ── typecheck ────────────────────────────────────────────────────────────────

step "Running type checks"

npm run typecheck --if-present && success "TypeScript OK" || warn "Type errors found (non-fatal)"

# ── done ─────────────────────────────────────────────────────────────────────

printf "\n${BOLD}${GREEN}  Installation complete!${RESET}\n\n"
printf "  ${DIM}Project location:${RESET}  %s\n" "$INSTALL_DIR"
printf "\n"
printf "  ${BOLD}Next steps:${RESET}\n"
printf "    1. Edit ${BOLD}%s/.env${RESET} with your Supabase credentials\n" "$INSTALL_DIR"
printf "    2. ${BOLD}cd %s${RESET}\n" "$INSTALL_DIR"
printf "    3. ${BOLD}npm run dev${RESET}        — start the development server\n"
printf "       ${BOLD}npm run preview${RESET}    — preview the production build\n"
printf "\n"
printf "  ${DIM}Docs:${RESET} https://github.com/Mrparadoxx/rb-web-ui\n\n"
