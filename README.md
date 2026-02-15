# TestCasePro AI

TestCasePro AI is a Next.js application that generates structured QA test cases from product requirements.

## Features
- AI-generated functional, edge, and API test scenarios
- Preview-first workflow before purchase
- Supabase-backed report storage
- Auth with Supabase email/password

## Current Payment Status
Razorpay integration is prepared but intentionally disabled until account setup is complete.

- Client behavior: payment button shows "under development" notice
- API behavior: `/api/create-order` and `/api/verify-payment` return `503` when payments are disabled
- Enable later with: `NEXT_PUBLIC_PAYMENTS_ENABLED=true`

## Stack
- Next.js 16 (App Router)
- TypeScript + ESLint
- Tailwind CSS 4
- Supabase
- OpenAI API
- Razorpay (integration gated by env flag)

## Environment Variables
Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

OPENAI_API_KEY=your_openai_api_key

NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret

NEXT_PUBLIC_PAYMENTS_ENABLED=false
```

## Local Development
```bash
npm install
npm run dev
```

## Quality Checks
```bash
npm run lint
npm run build
```
