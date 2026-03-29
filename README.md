# Phico-Photography
Premium photography business platform built with Next.js App Router, Tailwind CSS, and Supabase.

## Setup
1. Copy `.env.example` to `.env.local`
2. Add your Supabase project keys
3. Run the SQL inside `sql/schema.sql`
4. Install dependencies: `npm install`
5. Start development: `npm run dev`

## Included
- Public landing page
- Budget calculator UI
- Booking form wired to Supabase server action
- Admin dashboard shell
- Supabase schema with RLS starting point

## Next steps
- Replace mock queries with live Supabase queries
- Add Supabase Auth middleware for `/admin`
- Implement CRUD forms for admin modules
- Connect Supabase Storage for galleries and film thumbnails
