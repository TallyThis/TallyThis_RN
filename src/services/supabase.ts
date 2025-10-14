import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CONFIG } from '../config';

export const supabase = createClient(CONFIG.SUPABASE.URL, CONFIG.SUPABASE.ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Database types for TypeScript
export interface Database {
  public: {
    Tables: {
      app_user: {
        Row: {
          id: string;
          email: string;
          username: string;
          avatar_url: string | null;
          bio: string | null;
          is_verified: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          username: string;
          avatar_url?: string | null;
          bio?: string | null;
          is_verified?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          username?: string;
          avatar_url?: string | null;
          bio?: string | null;
          is_verified?: boolean;
          created_at?: string;
        };
      };
      poll: {
        Row: {
          id: string;
          creator_id: string;
          workspace_id: string | null;
          title: string;
          description: string | null;
          kind: 'binary' | 'multiple_choice' | 'dynamic';
          allow_multi: boolean;
          is_public: boolean;
          expires_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          creator_id: string;
          workspace_id?: string | null;
          title: string;
          description?: string | null;
          kind: 'binary' | 'multiple_choice' | 'dynamic';
          allow_multi?: boolean;
          is_public?: boolean;
          expires_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          creator_id?: string;
          workspace_id?: string | null;
          title?: string;
          description?: string | null;
          kind?: 'binary' | 'multiple_choice' | 'dynamic';
          allow_multi?: boolean;
          is_public?: boolean;
          expires_at?: string | null;
          created_at?: string;
        };
      };
      poll_option: {
        Row: {
          id: string;
          poll_id: string;
          option_text: string;
          idx: number;
        };
        Insert: {
          id?: string;
          poll_id: string;
          option_text: string;
          idx: number;
        };
        Update: {
          id?: string;
          poll_id?: string;
          option_text?: string;
          idx?: number;
        };
      };
      media_asset: {
        Row: {
          id: string;
          owner_id: string;
          kind: 'video' | 'image';
          url: string;
          width: number | null;
          height: number | null;
          duration_seconds: number | null;
          poster_url: string | null;
          storyboard_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          kind: 'video' | 'image';
          url: string;
          width?: number | null;
          height?: number | null;
          duration_seconds?: number | null;
          poster_url?: string | null;
          storyboard_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          kind?: 'video' | 'image';
          url?: string;
          width?: number | null;
          height?: number | null;
          duration_seconds?: number | null;
          poster_url?: string | null;
          storyboard_url?: string | null;
          created_at?: string;
        };
      };
      vote_session: {
        Row: {
          id: string;
          user_id: string;
          poll_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          poll_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          poll_id?: string;
          created_at?: string;
        };
      };
      vote: {
        Row: {
          id: string;
          vote_session_id: string;
          poll_option_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          vote_session_id: string;
          poll_option_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          vote_session_id?: string;
          poll_option_id?: string;
          created_at?: string;
        };
      };
    };
  };
}
