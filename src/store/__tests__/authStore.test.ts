import { renderHook, act } from '@testing-library/react-native';
import { useAuthStore } from '../authStore';

// Mock the auth service
jest.mock('../../services/auth', () => ({
  authService: {
    signIn: jest.fn(),
    signUp: jest.fn(),
    signOut: jest.fn(),
    getCurrentUser: jest.fn(),
    onAuthStateChange: jest.fn(),
  },
}));

describe('AuthStore', () => {
  beforeEach(() => {
    // Reset the store state before each test
    useAuthStore.setState({
      user: null,
      isLoading: false,
      isAuthenticated: false,
    });
  });

  it('should initialize with default state', () => {
    const { result } = renderHook(() => useAuthStore());
    
    expect(result.current.user).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('should set loading state during sign in', async () => {
    const { result } = renderHook(() => useAuthStore());
    
    const { authService } = require('../../services/auth');
    const mockUser = { id: '1', email: 'test@example.com', username: 'testuser' };
    
    authService.authService.signIn.mockResolvedValueOnce({
      data: { user: { id: '1', email: 'test@example.com' } },
      error: null,
    });
    authService.authService.getCurrentUser.mockResolvedValueOnce(mockUser);

    await act(async () => {
      await result.current.signIn('test@example.com', 'password');
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.user).toEqual(mockUser);
    expect(result.current.isAuthenticated).toBe(true);
  });

  it('should handle sign in error', async () => {
    const { result } = renderHook(() => useAuthStore());
    
    const { authService } = require('../../services/auth');
    authService.authService.signIn.mockRejectedValueOnce(new Error('Invalid credentials'));

    await act(async () => {
      try {
        await result.current.signIn('test@example.com', 'wrongpassword');
      } catch (error: any) {
        expect(error.message).toBe('Invalid credentials');
      }
    });

    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('should set loading state during sign up', async () => {
    const { result } = renderHook(() => useAuthStore());
    
    const { authService } = require('../../services/auth');
    const mockUser = { id: '1', email: 'test@example.com', username: 'John Doe' };
    
    authService.authService.signUp.mockResolvedValueOnce({
      data: { user: { id: '1', email: 'test@example.com' } },
      error: null,
    });
    authService.authService.getCurrentUser.mockResolvedValueOnce(mockUser);

    await act(async () => {
      await result.current.signUp('test@example.com', 'password', 'John Doe');
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.user).toEqual(mockUser);
    expect(result.current.isAuthenticated).toBe(true);
  });

  it('should handle sign up error', async () => {
    const { result } = renderHook(() => useAuthStore());
    
    const { authService } = require('../../services/auth');
    authService.authService.signUp.mockRejectedValueOnce(new Error('Email already exists'));

    await act(async () => {
      try {
        await result.current.signUp('test@example.com', 'password', 'John Doe');
      } catch (error: any) {
        expect(error.message).toBe('Email already exists');
      }
    });

    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('should sign out user', async () => {
    const { result } = renderHook(() => useAuthStore());
    
    // First sign in a user
    const { authService } = require('../../services/auth');
    const mockUser = { id: '1', email: 'test@example.com', username: 'testuser' };
    
    authService.authService.signIn.mockResolvedValueOnce({
      data: { user: { id: '1', email: 'test@example.com' } },
      error: null,
    });
    authService.authService.getCurrentUser.mockResolvedValueOnce(mockUser);

    await act(async () => {
      await result.current.signIn('test@example.com', 'password');
    });

    expect(result.current.isAuthenticated).toBe(true);

    // Then sign out
    authService.authService.signOut.mockResolvedValueOnce();

    await act(async () => {
      await result.current.signOut();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('should initialize auth state listener', () => {
    const { result } = renderHook(() => useAuthStore());
    
    const { authService } = require('../../services/auth');
    const mockCallback = jest.fn();
    
    authService.authService.onAuthStateChange.mockReturnValueOnce({
      data: { subscription: { unsubscribe: jest.fn() } },
    });

    act(() => {
      result.current.initialize();
    });

    expect(authService.authService.onAuthStateChange).toHaveBeenCalled();
  });
});
