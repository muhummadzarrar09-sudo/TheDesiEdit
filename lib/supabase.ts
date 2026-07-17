import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Types corresponding to our database schema
export interface User {
  id: string;
  username: string;
  email: string;
  bio: string;
  avatarUrl: string;
  role: 'writer' | 'admin';
  createdAt: string;
}

export interface Place {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Post {
  id: string;
  authorId: string;
  title: string;
  slug: string;
  content: string;
  coverImage: string;
  placeTag: string;
  placeId?: string;
  status: 'draft' | 'published';
  publishedAt?: string;
  createdAt: string;
  author?: User;
  place?: Place;
}

// Check if live Supabase credentials are configured in the environment
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isLiveSupabase = Boolean(
  supabaseUrl && 
  supabaseUrl !== 'https://your-project-ref.supabase.co' && 
  supabaseAnonKey && 
  !supabaseAnonKey.includes('your-anon-key')
);

export const supabase: SupabaseClient | null = isLiveSupabase
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

// Local InMemory store for out-of-the-box local development before deployment keys are set
class LocalStore {
  private users: User[] = [
    {
      id: '22222222-2222-2222-2222-222222222201',
      username: 'thedesk',
      email: 'admin@thedesiedit.com',
      bio: 'The official desk of The Desi Edit. Reviewing Desi life honestly.',
      avatarUrl: '',
      role: 'admin',
      createdAt: new Date().toISOString(),
    },
    {
      id: '22222222-2222-2222-2222-222222222202',
      username: 'zarrar',
      email: 'muhummad.zarrar@thedesiedit.com',
      bio: 'Lead tech editor & fashion critic exploring local craftsmanship.',
      avatarUrl: '',
      role: 'writer',
      createdAt: new Date().toISOString(),
    },
  ];

  private places: Place[] = [
    {
      id: '11111111-1111-1111-1111-111111111101',
      name: 'Islamabad',
      slug: 'islamabad',
      description: 'The Margalla foothills, rooftop chai khanas, and quiet bookstores.',
    },
    {
      id: '11111111-1111-1111-1111-111111111102',
      name: 'Lahore',
      slug: 'lahore',
      description: 'Historical fortresses, Anarkali bazaars, and vibrant food streets.',
    },
    {
      id: '11111111-1111-1111-1111-111111111103',
      name: 'Karachi',
      slug: 'karachi',
      description: 'Seaview breezes, bustling street food, and contemporary art galleries.',
    },
  ];

  private posts: Post[] = [
    {
      id: '33333333-3333-3333-3333-333333333301',
      authorId: '22222222-2222-2222-2222-222222222201',
      title: 'The rooftop chai khana everyone is posting about in F-7',
      slug: 'rooftop-chai-khana-islamabad',
      content: 'We spent three consecutive evenings at the newly opened rooftop tea house overlooking the Margalla Hills. The doodh patti has the right balance of cardamom and rich cream, and the ambiance justifies the hour-long wait on Friday night.\n\n### The Verdict\nDefinitely worth it if you arrive right before sunset.',
      coverImage: '/images/review-chai-khana.jpg',
      placeTag: 'Islamabad',
      placeId: '11111111-1111-1111-1111-111111111101',
      status: 'published',
      publishedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: '33333333-3333-3333-3333-333333333302',
      authorId: '22222222-2222-2222-2222-222222222202',
      title: 'The Khaadi unstitched lawn drop that actually survives a wash',
      slug: 'khaadi-unstitched-lawn-survives-wash',
      content: 'Every summer, unstitched lawn promises breathable luxury but often shrinks three inches after a single wash. We took three suits from the latest summer drop through rigorous washing machine cycles to separate marketing hype from reality.',
      coverImage: '/images/hero-fabric.jpg',
      placeTag: 'Lahore',
      placeId: '11111111-1111-1111-1111-111111111102',
      status: 'published',
      publishedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    },
    {
      id: '33333333-3333-3333-3333-333333333303',
      authorId: '22222222-2222-2222-2222-222222222201',
      title: 'The mehndi artist who ghosted after the advance',
      slug: 'mehndi-artist-ghosted-advance',
      content: 'Booking wedding vendors months in advance is stressful enough without communication breakdowns. Here is our comprehensive guide to securing crystal-clear contracts and protecting your deposit during shaadi season.',
      coverImage: '/images/hero-wedding.jpg',
      placeTag: 'Karachi',
      placeId: '11111111-1111-1111-1111-111111111103',
      status: 'published',
      publishedAt: new Date(Date.now() - 86400000 * 7).toISOString(),
      createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    },
  ];

  getUsers(): User[] { return this.users; }
  getUserById(id: string): User | undefined { return this.users.find(u => u.id === id); }
  getUserByUsername(username: string): User | undefined { return this.users.find(u => u.username === username); }
  getPlaces(): Place[] { return this.places; }
  getPlaceBySlug(slug: string): Place | undefined { return this.places.find(p => p.slug === slug); }
  getPosts(options?: { status?: string; placeSlug?: string; authorUsername?: string; query?: string }): Post[] {
    let list = [...this.posts];
    if (options?.status) {
      list = list.filter(p => p.status === options.status);
    }
    if (options?.placeSlug) {
      list = list.filter(p => p.placeTag.toLowerCase() === options.placeSlug?.toLowerCase());
    }
    if (options?.authorUsername) {
      const author = this.getUserByUsername(options.authorUsername);
      if (author) list = list.filter(p => p.authorId === author.id);
    }
    if (options?.query) {
      const q = options.query.toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q) || p.placeTag.toLowerCase().includes(q));
    }
    return list.map(p => ({
      ...p,
      author: this.getUserById(p.authorId),
      place: this.places.find(pl => pl.id === p.placeId) || { id: '0', name: p.placeTag, slug: p.placeTag.toLowerCase() },
    }));
  }
  getPostBySlug(slug: string): Post | undefined {
    const post = this.posts.find(p => p.slug === slug || p.id === slug);
    if (!post) return undefined;
    return {
      ...post,
      author: this.getUserById(post.authorId),
      place: this.places.find(pl => pl.id === post.placeId) || { id: '0', name: post.placeTag, slug: post.placeTag.toLowerCase() },
    };
  }
  createPost(post: Omit<Post, 'id' | 'createdAt'>): Post {
    const newPost: Post = {
      ...post,
      id: `post-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    this.posts.unshift(newPost);
    return newPost;
  }
  updatePost(id: string, updates: Partial<Post>): Post | undefined {
    const idx = this.posts.findIndex(p => p.id === id || p.slug === id);
    if (idx === -1) return undefined;
    this.posts[idx] = { ...this.posts[idx], ...updates };
    return this.posts[idx];
  }
  deletePost(id: string): boolean {
    const initialLen = this.posts.length;
    this.posts = this.posts.filter(p => p.id !== id && p.slug !== id);
    return this.posts.length < initialLen;
  }
}

export const localDB = new LocalStore();
