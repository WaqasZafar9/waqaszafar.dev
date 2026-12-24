# waqaszafar.dev

Personal portfolio of Waqas Zafar, a Software Engineer building web and mobile applications.

Live: https://waqaszafar.tech

## Stack

- Next.js 16 (App Router) and React 19
- Tailwind CSS v4, Framer Motion, Swiper
- Three.js / React Three Fiber for the hero visual
- Nodemailer for the contact form (`app/api/contact`)
- Vercel Analytics and Speed Insights

## Structure

- `app/` - layout, metadata, page and API routes
- `sections/` - page sections (About, Services, Experience, Projects, Skills, ...)
- `sections/projectsData.js` - project and case-study content
- `components/` - shared UI, hero, motion helpers
- `shared/contactMailer.js` - contact email sending

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run start
```

The contact form needs these environment variables (e.g. in `.env.local`): `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`, and optionally `SMTP_SERVICE` (defaults to `gmail`).
