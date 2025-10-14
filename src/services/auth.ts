import { supabase } from './supabase';
import { User } from '../types';

export class AuthService {
  async signUp(email: string, password: string, username: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
        },
      },
    });

    if (error) throw error;

    // Create user profile
    if (data.user) {
      const { error: profileError } = await supabase
        .from('app_user')
        .insert({
          id: data.user.id,
          email: data.user.email!,
          username,
        });

      if (profileError) {
        console.log('Profile creation error:', profileError);
        // Don't throw error for profile creation - user can still sign up
      }
    }

    return data;
  }

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  }

  async signInWithMagicLink(email: string) {
    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: 'tallythis://auth/callback',
      },
    });

    if (error) throw error;
    return data;
  }

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  async getCurrentUser(): Promise<User | null> {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) return null;

    // Try to get user profile, but handle case where it doesn't exist
    const { data: profile, error } = await supabase
      .from('app_user')
      .select('*')
      .eq('id', user.id)
      .single();

    // If profile doesn't exist, create a basic one
    if (error && error.code === 'PGRST116') {
      console.log('User profile not found, creating basic profile...');
      const { data: newProfile, error: createError } = await supabase
        .from('app_user')
        .insert({
          id: user.id,
          email: user.email!,
          username: user.email!.split('@')[0], // Use email prefix as username
        })
        .select('*')
        .single();

      if (createError) {
        console.error('Failed to create user profile:', createError);
        // Return a basic user object without profile data
        return {
          id: user.id,
          email: user.email!,
          username: user.email!.split('@')[0],
          avatarUrl: null,
          bio: null,
          isVerified: false,
          createdAt: new Date().toISOString(),
        };
      }

      return {
        id: newProfile.id,
        email: newProfile.email,
        username: newProfile.username,
        avatarUrl: newProfile.avatar_url,
        bio: newProfile.bio,
        isVerified: newProfile.is_verified,
        createdAt: newProfile.created_at,
      };
    }

    if (error) throw error;

    return {
      id: profile.id,
      email: profile.email,
      username: profile.username,
      avatarUrl: profile.avatar_url,
      bio: profile.bio,
      isVerified: profile.is_verified,
      createdAt: profile.created_at,
    };
  }

  async updateProfile(updates: Partial<Pick<User, 'username' | 'bio' | 'avatarUrl'>>) {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Not authenticated');

    const { error } = await supabase
      .from('app_user')
      .update({
        username: updates.username,
        bio: updates.bio,
        avatar_url: updates.avatarUrl,
      })
      .eq('id', user.id);

    if (error) throw error;
  }

  onAuthStateChange(callback: (user: User | null) => void) {
    return supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        try {
          const user = await this.getCurrentUser();
          callback(user);
        } catch (error) {
          console.error('Error getting current user:', error);
          callback(null);
        }
      } else {
        callback(null);
      }
    });
  }
}

export const authService = new AuthService();
