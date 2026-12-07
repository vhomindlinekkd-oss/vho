# Hostinger VPS Deployment Guide (VHO Website)

1. **Install Node.js (v20+) & PM2 on your Hostinger VPS**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   sudo npm install -g pm2
   ```

2. **Upload or Clone the Project** and create `.env.local` with your Google API keys:
   - `GOOGLE_CALENDAR_API_KEY=...`
   - `GOOGLE_CALENDAR_ID=vhomindlinekkd@gmail.com`
   - `BLOGGER_API_KEY=...`

3. **Install, Build & Start with PM2**:
   ```bash
   npm install
   npm run build
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

4. **Reverse Proxy (Nginx)** -> point your domain (`80/443`) to `http://127.0.0.1:3000`.
   All `/admin` edits and uploaded images save directly to `src/data/site-data.json` and `public/uploads/` on your Hostinger VPS disk.
