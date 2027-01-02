#!/bin/bash
set -e

echo "Pulling latest code from GitHub..."
git pull origin main

echo "Installing server dependencies..."
cd server
npm install --production

echo "Installing client dependencies and building..."
cd ../client
npm install
npm run build

echo "Restarting PM2 processes..."
pm2 restart vbimt-server || pm2 start ../server/server.js --name vbimt-server
pm2 restart vbimt-client || pm2 start npm --name vbimt-client -- start
pm2 save

echo "Deployment complete!"
