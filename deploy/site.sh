#!/usr/bin/env bash
# Installs or updates the SipUp website on Ubuntu 24.04. Run as root. Safe to run again.
set -euo pipefail
REPO=/opt/sirup-website
WEB=/var/www/sipup-website
export DEBIAN_FRONTEND=noninteractive NEEDRESTART_MODE=a NEXT_TELEMETRY_DISABLED=1

[ "$(id -u)" = 0 ] || { echo "Run this as root."; exit 1; }

main() {
  if [ ! -f /etc/nginx/sites-available/sipup-website ]; then
    echo "== First setup"
    if ! swapon --show | grep -q .; then
      fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile >/dev/null && swapon /swapfile
      grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
    fi
    apt-get update -q
    apt-get install -yq nginx certbot python3-certbot-nginx ufw rsync curl git
    if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 22 ]; then
      curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
      apt-get install -yq nodejs
    fi
    ufw allow OpenSSH && ufw allow 80/tcp && ufw allow 443/tcp && ufw --force enable
  fi

  echo "== Build"
  cd "$REPO"
  git pull --ff-only
  npm ci --no-audit --no-fund
  npm run build
  mkdir -p "$WEB"
  rsync -a --delete out/ "$WEB/"

  # Written once only: certbot adds the HTTPS lines to this file later
  if [ ! -f /etc/nginx/sites-available/sipup-website ]; then
    cp deploy/nginx.conf /etc/nginx/sites-available/sipup-website
    ln -sf /etc/nginx/sites-available/sipup-website /etc/nginx/sites-enabled/sipup-website
    rm -f /etc/nginx/sites-enabled/default
  fi
  nginx -t
  systemctl enable --now nginx
  systemctl reload nginx
  echo "== Done. The website is updated."
}
main "$@"
