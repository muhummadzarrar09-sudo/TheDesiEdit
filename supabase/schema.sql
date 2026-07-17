-- ═══════════════════════════════════════════════════════════════════════════════
-- SUPABASE DATABASE SCHEMA — The Desi Edit Multi-Tenant Platform
-- ═══════════════════════════════════════════════════════════════════════════════

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  username VARCHAR(64) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  bio TEXT DEFAULT 'Curator & Writer at The Desi Edit.',
  avatar_url TEXT DEFAULT '',
  role VARCHAR(32) DEFAULT 'writer' CHECK (role IN ('writer', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. PLACES TABLE
CREATE TABLE IF NOT EXISTS public.places (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(128) NOT NULL,
  slug VARCHAR(128) UNIQUE NOT NULL,
  description TEXT DEFAULT ''
);

-- 3. POSTS TABLE (With FK to users and places)
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  content TEXT NOT NULL,
  cover_image TEXT DEFAULT '',
  place_tag VARCHAR(128) NOT NULL,
  place_id UUID REFERENCES public.places(id) ON DELETE SET NULL,
  status VARCHAR(32) DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for rapid lookup and discovery layer
CREATE INDEX IF NOT EXISTS idx_posts_status ON public.posts(status);
CREATE INDEX IF NOT EXISTS idx_posts_author_id ON public.posts(author_id);
CREATE INDEX IF NOT EXISTS idx_posts_place_id ON public.posts(place_id);
CREATE INDEX IF NOT EXISTS idx_posts_place_tag ON public.posts(place_tag);
CREATE INDEX IF NOT EXISTS idx_users_username ON public.users(username);

-- Seed Initial Places
INSERT INTO public.places (id, name, slug, description) VALUES
  ('11111111-1111-1111-1111-111111111101', 'Islamabad', 'islamabad', 'The Margalla foothills, rooftop chai khanas, and quiet bookstores.'),
  ('11111111-1111-1111-1111-111111111102', 'Lahore', 'lahore', 'Historical fortresses, Anarkali bazaars, and vibrant food streets.'),
  ('11111111-1111-1111-1111-111111111103', 'Karachi', 'karachi', 'Seaview breezes, bustling street food, and contemporary art galleries.')
ON CONFLICT (slug) DO NOTHING;

-- Seed Initial Admin User
INSERT INTO public.users (id, username, email, bio, avatar_url, role) VALUES
  ('22222222-2222-2222-2222-222222222201', 'thedesk', 'admin@thedesiedit.com', 'The official desk of The Desi Edit. Reviewing Desi life honestly.', '', 'admin'),
  ('22222222-2222-2222-2222-222222222202', 'zarrar', 'muhummad.zarrar@thedesiedit.com', 'Lead tech editor & fashion critic exploring local craftsmanship.', '', 'writer')
ON CONFLICT (username) DO NOTHING;

-- Seed Initial Posts
INSERT INTO public.posts (id, author_id, title, slug, content, cover_image, place_tag, place_id, status, published_at) VALUES
  (
    '33333333-3333-3333-3333-333333333301',
    '22222222-2222-2222-2222-222222222201',
    'The rooftop chai khana everyone is posting about in F-7',
    'rooftop-chai-khana-islamabad',
    'We spent three consecutive evenings at the newly opened rooftop tea house overlooking the Margalla Hills. The doodh patti has the right balance of cardamom and rich cream, and the ambiance justifies the hour-long wait on Friday night.\n\n### The Verdict\nDefinitely worth it if you arrive right before sunset.',
    '/images/review-chai-khana.jpg',
    'Islamabad',
    '11111111-1111-1111-1111-111111111101',
    'published',
    NOW() - INTERVAL '2 days'
  ),
  (
    '33333333-3333-3333-3333-333333333302',
    '22222222-2222-2222-2222-222222222202',
    'The Khaadi unstitched lawn drop that actually survives a wash',
    'khaadi-unstitched-lawn-survives-wash',
    'Every summer, unstitched lawn promises breathable luxury but often shrinks three inches after a single wash. We took three suits from the latest summer drop through rigorous washing machine cycles to separate marketing hype from reality.',
    '/images/hero-fabric.jpg',
    'Lahore',
    '11111111-1111-1111-1111-111111111102',
    'published',
    NOW() - INTERVAL '5 days'
  ),
  (
    '33333333-3333-3333-3333-333333333303',
    '22222222-2222-2222-2222-222222222201',
    'The mehndi artist who ghosted after the advance',
    'mehndi-artist-ghosted-advance',
    'Booking wedding vendors months in advance is stressful enough without communication breakdowns. Here is our comprehensive guide to securing crystal-clear contracts and protecting your deposit during shaadi season.',
    '/images/hero-wedding.jpg',
    'Karachi',
    '11111111-1111-1111-1111-111111111103',
    'published',
    NOW() - INTERVAL '7 days'
  )
ON CONFLICT (slug) DO NOTHING;
