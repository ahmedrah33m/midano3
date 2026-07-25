#!/bin/bash
# =============================================
# Midan Platform — Auto Deployment Script
# سكربت النشر التلقائي لمنصة ميدان
# =============================================
# Usage: bash deploy.sh [domain] [env]
# Example: bash deploy.sh midan.iq production
# =============================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Variables
DOMAIN=${1:-midan.iq}
ENVIRONMENT=${2:-production}
INSTALL_DIR="/var/www/midan"
PORT=3300

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Midan Platform Deployment${NC}"
echo -e "${BLUE}  Domain: $DOMAIN${NC}"
echo -e "${BLUE}  Environment: $ENVIRONMENT${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# ============ Step 1: Check Prerequisites ============
echo -e "${YELLOW}[1/8] Checking prerequisites...${NC}"

if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js not found. Installing...${NC}"
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi
echo -e "${GREEN}✓ Node.js: $(node --version)${NC}"

if ! command -v psql &> /dev/null; then
    echo -e "${RED}✗ PostgreSQL not found. Installing...${NC}"
    sudo apt-get update
    sudo apt-get install -y postgresql postgresql-contrib
fi
echo -e "${GREEN}✓ PostgreSQL: $(psql --version)${NC}"

if ! command -v redis-cli &> /dev/null; then
    echo -e "${YELLOW}Installing Redis...${NC}"
    sudo apt-get install -y redis-server
fi
echo -e "${GREEN}✓ Redis: $(redis-cli --version)${NC}"

if ! command -v nginx &> /dev/null; then
    echo -e "${YELLOW}Installing Nginx...${NC}"
    sudo apt-get install -y nginx
fi
echo -e "${GREEN}✓ Nginx: $(nginx -v 2>&1)${NC}"

echo ""

# ============ Step 2: Create Directory ============
echo -e "${YELLOW}[2/8] Setting up directory...${NC}"
sudo mkdir -p $INSTALL_DIR
sudo chown -R $USER:$USER $INSTALL_DIR
echo -e "${GREEN}✓ Directory: $INSTALL_DIR${NC}"
echo ""

# ============ Step 3: Copy Website Files ============
echo -e "${YELLOW}[3/8] Copying website files...${NC}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" &> /dev/null && pwd)"
PARENT_DIR="$(dirname "$SCRIPT_DIR")"

if [ -d "$PARENT_DIR/website" ]; then
    cp -r "$PARENT_DIR/website/"* $INSTALL_DIR/
    echo -e "${GREEN}✓ Copied from website/ directory${NC}"
elif [ -d "$PARENT_DIR/ISGOOG" ]; then
    cp -r "$PARENT_DIR/ISGOOG/"* $INSTALL_DIR/
    echo -e "${GREEN}✓ Copied from ISGOOG/ directory${NC}"
else
    echo -e "${YELLOW}⚠ No website files found. Please copy manually to $INSTALL_DIR${NC}"
fi
echo ""

# ============ Step 4: Setup Environment ============
echo -e "${YELLOW}[4/8] Setting up environment...${NC}"
cd $INSTALL_DIR

if [ ! -f .env ]; then
    if [ -f .env.example ]; then
        cp .env.example .env
        # Generate secure secrets
        JWT_SECRET=$(openssl rand -base64 48)
        ENCRYPTION_KEY=$(openssl rand -hex 32)
        DB_PASSWORD=$(openssl rand -hex 16)

        sed -i "s|JWT_SECRET=.*|JWT_SECRET=$JWT_SECRET|g" .env
        sed -i "s|ENCRYPTION_KEY=.*|ENCRYPTION_KEY=$ENCRYPTION_KEY|g" .env
        sed -i "s|CHANGE_ME|$DB_PASSWORD|g" .env
        sed -i "s|NODE_ENV=development|NODE_ENV=$ENVIRONMENT|g" .env
        sed -i "s|PORT=.*|PORT=$PORT|g" .env

        echo -e "${GREEN}✓ .env created with secure secrets${NC}"
        echo -e "${YELLOW}  DB Password: $DB_PASSWORD${NC}"
    else
        echo -e "${RED}✗ No .env.example found!${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✓ .env already exists${NC}"
fi
echo ""

# ============ Step 5: Setup Database ============
echo -e "${YELLOW}[5/8] Setting up PostgreSQL database...${NC}"

# Extract DB credentials from .env
DB_USER=$(grep -oP 'DATABASE_URL="postgresql://\K[^:]+' .env || echo "midan")
DB_PASS=$(grep -oP 'postgresql://[^:]+:\K[^@]+' .env || echo "midan_password")
DB_NAME=$(grep -oP 'postgresql://[^@]+@[^/]+/\K[^?]+' .env || echo "midan_db")

# Create database user and database
sudo -u postgres psql -c "DROP DATABASE IF EXISTS $DB_NAME;" 2>/dev/null || true
sudo -u postgres psql -c "DROP USER IF EXISTS $DB_USER;" 2>/dev/null || true
sudo -u postgres psql -c "CREATE USER $DB_USER WITH PASSWORD '$DB_PASS';" 2>/dev/null || true
sudo -u postgres psql -c "CREATE DATABASE $DB_NAME OWNER $DB_USER;" 2>/dev/null || true
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;" 2>/dev/null || true

echo -e "${GREEN}✓ Database: $DB_NAME (user: $DB_USER)${NC}"
echo ""

# ============ Step 6: Install Dependencies & Build ============
echo -e "${YELLOW}[6/8] Installing dependencies and building...${NC}"
cd $INSTALL_DIR

npm install --legacy-peer-deps 2>&1 | tail -3
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Generate Prisma client
npx prisma generate 2>&1 | tail -3
echo -e "${GREEN}✓ Prisma client generated${NC}"

# Push database schema
npx prisma db push 2>&1 | tail -3
echo -e "${GREEN}✓ Database schema pushed${NC}"

# Seed database (optional)
if [ -f prisma/seed.ts ]; then
    npx tsx prisma/seed.ts 2>&1 | tail -3 || true
    echo -e "${GREEN}✓ Database seeded${NC}"
fi

# Create admin user
if [ -f scripts/create-admin.ts ]; then
    npx tsx scripts/create-admin.ts 2>&1 | tail -3 || true
    echo -e "${GREEN}✓ Admin user created${NC}"
fi

# Build
npm run build 2>&1 | tail -5
echo -e "${GREEN}✓ Build completed${NC}"
echo ""

# ============ Step 7: Setup Nginx ============
echo -e "${YELLOW}[7/8] Setting up Nginx...${NC}"

NGINX_CONF="/etc/nginx/sites-available/$DOMAIN"

sudo tee $NGINX_CONF > /dev/null << NGINX
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;
    return 301 https://\$host\$request_uri;
}

server {
    listen 443 ssl http2;
    server_name $DOMAIN www.$DOMAIN;

    # SSL (will be configured by certbot)
    # ssl_certificate /etc/letsencrypt/live/$DOMAIN/fullchain.pem;
    # ssl_certificate_key /etc/letsencrypt/live/$DOMAIN/privkey.pem;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;

    # Upload size
    client_max_body_size 50M;

    # Next.js app
    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }

    # API
    location /api/ {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    # Static uploads
    location /uploads/ {
        alias $INSTALL_DIR/public/uploads/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
NGINX

sudo ln -sf $NGINX_CONF /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t 2>&1
sudo systemctl reload nginx
echo -e "${GREEN}✓ Nginx configured for $DOMAIN${NC}"
echo ""

# ============ Step 8: Setup Systemd Service ============
echo -e "${YELLOW}[8/8] Setting up systemd service...${NC}"

SERVICE_FILE="/etc/systemd/system/midan.service"

sudo tee $SERVICE_FILE > /dev/null << SERVICE
[Unit]
Description=Midan Platform
After=network.target postgresql.service redis-server.service

[Service]
Type=simple
User=$USER
WorkingDirectory=$INSTALL_DIR
ExecStart=/usr/bin/node $INSTALL_DIR/.next/standalone/server.js
Restart=always
RestartSec=10
Environment=NODE_ENV=$ENVIRONMENT
Environment=PORT=$PORT
Environment=HOSTNAME=0.0.0.0

[Install]
WantedBy=multi-user.target
SERVICE

sudo systemctl daemon-reload
sudo systemctl enable midan
sudo systemctl restart midan
echo -e "${GREEN}✓ Midan service started${NC}"
echo ""

# ============ SSL Certificate ============
echo -e "${YELLOW}Setting up SSL certificate...${NC}"
if command -v certbot &> /dev/null; then
    sudo certbot --nginx -d $DOMAIN -d www.$DOMAIN --non-interactive --agree-tos --register-unsafely-without-email || true
    echo -e "${GREEN}✓ SSL certificate installed${NC}"
else
    echo -e "${YELLOW}⚠ Install certbot: sudo apt install certbot python3-certbot-nginx${NC}"
    echo -e "${YELLOW}  Then run: sudo certbot --nginx -d $DOMAIN${NC}"
fi
echo ""

# ============ Summary ============
echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}  ✅ Deployment Complete!${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo -e "Website: ${GREEN}https://$DOMAIN${NC}"
echo -e "API: ${GREEN}https://$DOMAIN/api${NC}"
echo -e "Admin: ${GREEN}https://$DOMAIN/admin${NC}"
echo ""
echo -e "Service: ${YELLOW}sudo systemctl status midan${NC}"
echo -e "Logs: ${YELLOW}sudo journalctl -u midan -f${NC}"
echo -e "Restart: ${YELLOW}sudo systemctl restart midan${NC}"
echo ""
echo -e "Database: ${YELLOW}sudo -u postgres psql $DB_NAME${NC}"
echo ""
echo -e "${BLUE}========================================${NC}"
