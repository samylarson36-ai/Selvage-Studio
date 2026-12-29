# Selvage Studio — high-conversion landing page (B2B pattern studio)
Static site: HTML + CSS + vanilla JS, no build step. Works on Vercel, Netlify and Cloudflare Pages.

## Go live: edit CONFIG at the top of js/main.js
1. FORM — lead/booking/contact endpoint. Preset to a Formspree form; swap for Make, Zapier, HubSpot or your CRM webhook.
2. WHATSAPP — your WhatsApp Business number (international format, no "+").
3. PAY — one payment-link URL per plan (Flutterwave, PayPal.me/checkout link, Paddle, Lemon Squeezy…). Empty = demo mode.
4. Booking: the slot picker is built in and sends the chosen slot to FORM. To use Calendly instead, replace the .cal block with Calendly's inline embed.
Also update: legal text in privacy.html, contact email in the footer, and add your domain to a sitemap.xml.

## Images
All photos are in img/ (WebP, lazy-loaded, fixed dimensions). Logo files: logo.svg / logo-light.svg. Social preview: og-image.jpg. Favicons: favicon.png, apple-touch-icon.png. To change a photo, overwrite the file with the same name.
