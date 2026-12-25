# travelanzotune.com

TravelanzoTune — car rental concierge + satellite radio subscriptions with 24/7 care.
Powered by Travelanzo Travel Tech Solutions. Tagline: *Turn Every Rental Drive Into a Connected Ride.*

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Brand name, phone (877) 919-0003, email, address, nav and policy links (plus the separate Radio Services line, (833) 995-7771) all live in `app/data/site.ts`.

## Deploy (Contabo VPS, PM2 + Nginx)

The app listens on `127.0.0.1:3410` (see `ecosystem.config.cjs`).
First time: `bash deploy/setup-server.sh`; after that: `bash /var/www/travelanzotune/deploy/deploy.sh`.
