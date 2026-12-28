# SipUp marketing website

Next.js (App Router, TypeScript). No database and no environment variables.

```
npm install
npm run dev      # http://localhost:3000
npm run build
```

- Business details, cities and menus: `lib/site.ts`
- Questions and answers: `lib/faqs.ts`
- Colours and layout: `app/globals.css`

Copy rules from the client: never say "chilled"; use "Other Brands", not "City Local".

## Deploy (DigitalOcean, Ubuntu 24.04)

First time, as root on the server:

```
git clone https://github.com/sipup-stack/sirup-website /opt/sirup-website
bash /opt/sirup-website/deploy/site.sh
```

When `sipup.co.in` points to the server, turn on HTTPS once:

```
certbot --nginx -d sipup.co.in -d www.sipup.co.in --redirect
```

After every change pushed to `main`: `bash /opt/sirup-website/deploy/site.sh`
