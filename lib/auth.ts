import { User, localDB } from './supabase';

export interface AuthSession {
  user: User;
  token?: string;
  provider?: 'google' | 'apple' | 'email' | 'clerk';
}

// Client-side / Server-side session retrieval helper
export async function getCurrentUser(): Promise<User | null> {
  // Check if running on server vs browser
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('thedesiedit-session');
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.user || null;
      }
    } catch {}
  }
  // Default fallback user for SSR/local development dashboard rendering if no active session
  return localDB.getUserById('22222222-2222-2222-2222-222222222202') || null;
}

export function isClerkEnabled(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
}
