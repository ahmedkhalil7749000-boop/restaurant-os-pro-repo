# Restaurant OS Pro

نظام إدارة مطاعم بواجهة عربية (RTL) — React + Vite + Supabase.
Arabic RTL restaurant management app: POS, menu items, inventory, purchases, waste, suppliers, daily closing, reports, JSON backup.

## Quick start
```bash
npm install
cp .env.example .env   # add your Supabase URL + anon key (optional)
npm run dev
```
Run `supabase/schema.sql` in the Supabase SQL Editor to create tables.
Without Supabase keys the app runs in **local demo mode** (data saved in the browser's localStorage).

## Stack
JavaScript (React 18, Vite 6) · SQL (PostgreSQL / Supabase) · GitHub Actions CI

## Status: MVP
Not yet production-ready. Still missing: login UI, multi-tenant isolation, recipe editor, edit/delete, invoice printing, automated tests.
`supabase/hardening.sql` contains a draft RLS policy and an atomic `record_sale` function (untested; needs the login UI first).

## License
MIT
