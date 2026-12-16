#!/usr/bin/env bash
# One-time setup on the shared Contabo VPS (Ubuntu 24.04, Node 20, PM2, Nginx, Certbot
# already installed and serving other sites). Run as root:
#   bash setup-server.sh
# Safe for the other sites: it does not touch the firewall, the default Nginx site,
# other PM2 apps or the global Node version. The app listens on 127.0.0.1:3410.
set -euo pipefail

REPO_URL="${REPO_URL:-https://github.com/codingnerve/travelanzotune.git}"
APP_DIR="${APP_DIR:-/var/www/travelanzotune}"
DOMAIN="${DOMAIN:-travelanzotune.com}"

if [ ! -d "$APP_DIR/.git" ]; then
  git clone "$REPO_URL" "$APP_DIR"
fi
cd "$APP_DIR"
npm ci
npm run build

pm2 start ecosystem.config.cjs
pm2 save

cp deploy/nginx-travelanzotune.conf /etc/nginx/sites-available/travelanzotune
ln -sf /etc/nginx/sites-available/travelanzotune /etc/nginx/sites-enabled/travelanzotune
nginx -t
systemctl reload nginx

echo "Once $DOMAIN points at this server, enable HTTPS with:"
echo "  certbot --nginx -d $DOMAIN -d www.$DOMAIN --redirect"
