# SAFETYMALL — e-Commerce Storefront (`safetymall.mn`)

erxes 3.0 storefront for **SAFETYMALL** — Mongolia's industrial safety, personal protective equipment (PPE), and workwear store ("Safety is always a good investment. Аюулгүй байдалд хөрөнгө оруулах нь үргэлж зөв шийдэл.").

## Features
- Full product catalog imported from `safetymall.mn` (PPE, Workwear, Welding, Fall Protection, Tools & Measuring, Cleaning & Storage)
- QPay QR & Mongolian banking deep-link checkout (erxes 3.0 live + sandbox fallback)
- eBarimt receipt generation (Individual lottery & Organization 7-digit TIN, 10% inclusive VAT)
- Ulaanbaatar delivery zones (Standard UB delivery & Self-pickup at Bayanzurkh 25th khoroo) and 5-step order status tracker
- Automated end-to-end test order verification (`npm run test:order`)

## Setup
```bash
cp .env.example .env.local
npm install
npm run dev
```

## Verification
```bash
npm run lint
npm run typecheck
npm run test:order
npm run build
```
