# ChurchConnect

A multilingual church website starter for Tamil, Telugu and English-speaking churches.

## Current prototype
- Responsive Next.js App Router website
- English, Tamil and Telugu language switcher
- Home, ministry, sermons, worship songs, events, prayer request and ministry team sections
- Interactive demo sermon/song selection and demo prayer form
- Sample content only; no real church member data is collected

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Next development phases
1. Supabase Auth, PostgreSQL and Storage.
2. Multi-church tenant model with Row Level Security.
3. Admin dashboard and per-church branding.
4. Prayer Team membership, assigned leaders, attendance and reports.
5. Secure prayer requests, song/PDF library and media playback.
6. Bible reference helper with verified Scripture references.
7. Capacitor Android application.

## Important
- The prayer form is a frontend demo. It does not transmit or store submissions.
- Sermons and songs are placeholders; no audio is connected.
- Do not collect real prayer requests until secure storage and role-based access are implemented.
- Upload church songs, logos, photos and recordings only with permission and the necessary rights.
- Never commit real secrets or `.env.local`.
- Vercel Hobby is intended for personal, non-commercial use; choose an appropriate plan before commercial operation.
