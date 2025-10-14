import { authService } from '../auth';
import { supabase } from '../supabase';

// Mock Supabase client
jest.mock('../supabase', () => ({
  supabase: {
    auth: {
      signInWithPassword: jest.fn(),
      signUp: jest.fn(),
      signOut: jest.fn(),
      getUser: jest.fn(),
      onAuthStateChange: jest.fn(),
      signInWithOtp: jest.fn(),
    },
    from: jest.fn(() => ({
      insert: jest.fn().mockReturnThis(),
      select: jest.fn().mockReturnThis(),
      eq: jest.fn().mockReturnThis(),
      single: jest.fn(),
    })),
  },
}));

describe('AuthService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('signIn', () => {
    it('should sign in user with valid credentials', async () => {
      const mockUser = { id: '1', email: 'test@example.com' };
      const mockSession = { access_token: 'token', user: mockUser };
      
      (supabase.auth.signInWithPassword as jest.Mock).mockResolvedValueOnce({
        data: { user: mockUser, session: mockSession },
        error: null,
      });

      const result = await authService.signIn('test@example.com', 'password');

      expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password',
      });
      expect(result.data.user).toEqual(mockUser);
    });

    it('should handle invalid credentials', async () => {
      const errorMessage = 'Invalid login credentials';
      
      (supabase.auth.signInWithPassword as jest.Mock).mockResolvedValueOnce({
        data: null,
        error: { message: errorMessage },
      });

      await expect(authService.signIn('test@example.com', 'wrongpassword')).rejects.toThrow(errorMessage);
    });
  });

  describe('signUp', () => {
    it('should sign up user with valid data', async () => {
      const mockUser = { id: '1', email: 'test@example.com' };
      const mockSession = { access_token: 'token', user: mockUser };
      
      (supabase.auth.signUp as jest.Mock).mockResolvedValueOnce({
        data: { user: mockUser, session: mockSession },
        error: null,
      });

      const result = await authService.signUp('test@example.com', 'password', 'John Doe');

      expect(supabase.auth.signUp).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password',
        options: {
          data: {
            username: 'John Doe',
          },
        },
      });
      expect(result.data.user).toEqual(mockUser);
    });

    it('should handle sign up error', async () => {
      const errorMessage = 'User already registered';
      
      (supabase.auth.signUp as jest.Mock).mockResolvedValueOnce({
        data: null,
        error: { message: errorMessage },
      });

      await expect(authService.signUp('test@example.com', 'password', 'John Doe')).rejects.toThrow(errorMessage);
    });
  });

  describe('signOut', () => {
    it('should sign out user successfully', async () => {
      (supabase.auth.signOut as jest.Mock).mockResolvedValueOnce({
        error: null,
      });

      await authService.signOut();

      expect(supabase.auth.signOut).toHaveBeenCalled();
    });

    it('should handle sign out error', async () => {
      const errorMessage = 'Sign out failed';
      
      (supabase.auth.signOut as jest.Mock).mockResolvedValueOnce({
        error: { message: errorMessage },
      });

      await expect(authService.signOut()).rejects.toThrow(errorMessage);
    });
  });

  describe('getCurrentUser', () => {
    it('should return current user when authenticated', async () => {
      const mockUser = { id: '1', email: 'test@example.com' };
      const mockProfile = { 
        id: '1', 
        email: 'test@example.com', 
        username: 'testuser',
        avatar_url: null,
        bio: null,
        is_verified: false,
        created_at: '2023-01-01T00:00:00Z'
      };
      
      (supabase.auth.getUser as jest.Mock).mockResolvedValueOnce({
        data: { user: mockUser },
        error: null,
      });

      (supabase.from as jest.Mock).mockReturnValueOnce({
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        single: jest.fn().mockResolvedValueOnce({
          data: mockProfile,
          error: null,
        }),
      });

      const result = await authService.getCurrentUser();

      expect(result).toEqual({
        id: mockProfile.id,
        email: mockProfile.email,
        username: mockProfile.username,
        avatarUrl: mockProfile.avatar_url,
        bio: mockProfile.bio,
        isVerified: mockProfile.is_verified,
        createdAt: mockProfile.created_at,
      });
    });

    it('should return null when no user', async () => {
      (supabase.auth.getUser as jest.Mock).mockResolvedValueOnce({
        data: { user: null },
        error: null,
      });

      const result = await authService.getCurrentUser();

      expect(result).toBeNull();
    });
  });

  describe('signInWithMagicLink', () => {
    it('should send magic link successfully', async () => {
      (supabase.auth.signInWithOtp as jest.Mock).mockResolvedValueOnce({
        data: {},
        error: null,
      });

      const result = await authService.signInWithMagicLink('test@example.com');

      expect(supabase.auth.signInWithOtp).toHaveBeenCalledWith({
        email: 'test@example.com',
        options: {
          emailRedirectTo: 'tallythis://auth/callback',
        },
      });
      expect(result.data).toEqual({});
    });

    it('should handle magic link error', async () => {
      const errorMessage = 'Failed to send magic link';
      
      (supabase.auth.signInWithOtp as jest.Mock).mockResolvedValueOnce({
        data: null,
        error: { message: errorMessage },
      });

      await expect(authService.signInWithMagicLink('test@example.com')).rejects.toThrow(errorMessage);
    });
  });

  describe('onAuthStateChange', () => {
    it('should set up auth state change listener', () => {
      const mockCallback = jest.fn();
      
      (supabase.auth.onAuthStateChange as jest.Mock).mockReturnValueOnce({
        data: { subscription: { unsubscribe: jest.fn() } },
      });

      const result = authService.onAuthStateChange(mockCallback);

      expect(supabase.auth.onAuthStateChange).toHaveBeenCalled();
      expect(result).toBeDefined();
    });
  });
});