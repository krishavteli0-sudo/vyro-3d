# VYRO 3D — futuristic video platform starter

## Run locally
1. Install Node.js 20+.
2. In this folder run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

## Included
- Responsive futuristic dark/glass UI with a Three.js React Three Fiber ambient 3D scene.
- Animated hero, floating video cards, category filters and live search.
- Video detail/player-style page, recommendations, likes, subscriptions and comments demo.
- Vertical Shorts browsing demo.
- Upload modal with local file selection and metadata fields.

## Important: demo vs production
This is an interactive front-end starter. Upload currently validates a selected file/title and shows a demo confirmation; it does not transfer or publish media. The player uses visual sample artwork rather than hosted video streams. To launch publicly, add authentication, database/API, object storage (S3/R2), transcoding/HLS, moderation, real comments/likes/subscriptions, and secure upload validation. Replace sample Unsplash imagery with licensed creator thumbnails.

## Accounts and cloud uploads
1. Create a project at supabase.com.
2. In SQL Editor, run `supabase/schema.sql` once.
3. Copy `.env.local.example` to `.env.local` and fill in your project URL and anon (publishable) key. Never put the service_role or secret key here.
4. Run `npm install`, then `npm run dev`.

The free plan limits file size (about 50 MB) and total storage. Add moderation before opening sign-ups to the public.
