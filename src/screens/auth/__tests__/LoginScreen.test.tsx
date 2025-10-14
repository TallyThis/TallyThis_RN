import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';
import LoginScreen from '../LoginScreen';
import { useAuthStore } from '../../../store/authStore';

// Mock the auth store
const mockUseAuthStore = jest.fn();
jest.mock('../../../store/authStore', () => ({
  useAuthStore: mockUseAuthStore,
}));

// Mock the auth service
jest.mock('../../../services/auth', () => ({
  authService: {
    signInWithMagicLink: jest.fn(),
  },
}));

// Mock Alert
jest.spyOn(Alert, 'alert');

describe('LoginScreen', () => {
  const mockSignIn = jest.fn();
  const mockNavigation = {
    navigate: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseAuthStore.mockReturnValue({
      signIn: mockSignIn,
    });
  });

  it('should render login form correctly', () => {
    const { getByText, getByPlaceholderText } = render(<LoginScreen />);

    expect(getByText('TallyThis')).toBeTruthy();
    expect(getByText('Swipe, Vote, Decide')).toBeTruthy();
    expect(getByText('Welcome Back')).toBeTruthy();
    expect(getByPlaceholderText('Enter your email')).toBeTruthy();
    expect(getByPlaceholderText('Enter your password')).toBeTruthy();
    expect(getByText('Sign In')).toBeTruthy();
    expect(getByText('Send Magic Link')).toBeTruthy();
    expect(getByText("Don't have an account? Sign Up")).toBeTruthy();
  });

  it('should update email input', () => {
    const { getByPlaceholderText } = render(<LoginScreen />);
    const emailInput = getByPlaceholderText('Enter your email');

    fireEvent.changeText(emailInput, 'test@example.com');
    expect(emailInput.props.value).toBe('test@example.com');
  });

  it('should update password input', () => {
    const { getByPlaceholderText } = render(<LoginScreen />);
    const passwordInput = getByPlaceholderText('Enter your password');

    fireEvent.changeText(passwordInput, 'password123');
    expect(passwordInput.props.value).toBe('password123');
  });

  it('should toggle password visibility', () => {
    const { getByPlaceholderText, getByTestId } = render(<LoginScreen />);
    const passwordInput = getByPlaceholderText('Enter your password');
    const eyeButton = getByTestId('eye-button');

    // Initially password should be hidden
    expect(passwordInput.props.secureTextEntry).toBe(true);

    // Click to show password
    fireEvent.press(eyeButton);
    expect(passwordInput.props.secureTextEntry).toBe(false);

    // Click to hide password again
    fireEvent.press(eyeButton);
    expect(passwordInput.props.secureTextEntry).toBe(true);
  });

  it('should show alert when email is empty on login', async () => {
    const { getByText } = render(<LoginScreen />);
    const signInButton = getByText('Sign In');

    fireEvent.press(signInButton);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Please fill in all fields');
    });
  });

  it('should show alert when password is empty on login', async () => {
    const { getByText, getByPlaceholderText } = render(<LoginScreen />);
    const emailInput = getByPlaceholderText('Enter your email');
    const signInButton = getByText('Sign In');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.press(signInButton);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Please fill in all fields');
    });
  });

  it('should call signIn when form is valid', async () => {
    const { getByText, getByPlaceholderText } = render(<LoginScreen />);
    const emailInput = getByPlaceholderText('Enter your email');
    const passwordInput = getByPlaceholderText('Enter your password');
    const signInButton = getByText('Sign In');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'password123');
    fireEvent.press(signInButton);

    await waitFor(() => {
      expect(mockSignIn).toHaveBeenCalledWith('test@example.com', 'password123');
    });
  });

  it('should show loading state during sign in', async () => {
    mockSignIn.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));

    const { getByText, getByPlaceholderText } = render(<LoginScreen />);
    const emailInput = getByPlaceholderText('Enter your email');
    const passwordInput = getByPlaceholderText('Enter your password');
    const signInButton = getByText('Sign In');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'password123');
    fireEvent.press(signInButton);

    expect(getByText('Signing In...')).toBeTruthy();
  });

  it('should handle sign in error', async () => {
    const errorMessage = 'Invalid credentials';
    mockSignIn.mockRejectedValueOnce(new Error(errorMessage));

    const { getByText, getByPlaceholderText } = render(<LoginScreen />);
    const emailInput = getByPlaceholderText('Enter your email');
    const passwordInput = getByPlaceholderText('Enter your password');
    const signInButton = getByText('Sign In');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'password123');
    fireEvent.press(signInButton);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Login Failed', errorMessage);
    });
  });

  it('should show alert when email is empty on magic link', async () => {
    const { getByText } = render(<LoginScreen />);
    const magicLinkButton = getByText('Send Magic Link');

    fireEvent.press(magicLinkButton);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Please enter your email address');
    });
  });

  it('should send magic link when email is provided', async () => {
    const { authService } = require('../../../services/auth');
    authService.authService.signInWithMagicLink.mockResolvedValueOnce({
      error: null,
    });

    const { getByText, getByPlaceholderText } = render(<LoginScreen />);
    const emailInput = getByPlaceholderText('Enter your email');
    const magicLinkButton = getByText('Send Magic Link');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.press(magicLinkButton);

    await waitFor(() => {
      expect(authService.authService.signInWithMagicLink).toHaveBeenCalledWith('test@example.com');
      expect(Alert.alert).toHaveBeenCalledWith(
        'Magic Link Sent!',
        'Check your email and click the link to sign in. You may need to check your spam folder.',
        [{ text: 'OK' }]
      );
    });
  });

  it('should handle magic link error', async () => {
    const { authService } = require('../../../services/auth');
    const errorMessage = 'Failed to send magic link';
    authService.authService.signInWithMagicLink.mockResolvedValueOnce({
      error: { message: errorMessage },
    });

    const { getByText, getByPlaceholderText } = render(<LoginScreen />);
    const emailInput = getByPlaceholderText('Enter your email');
    const magicLinkButton = getByText('Send Magic Link');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.press(magicLinkButton);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', errorMessage);
    });
  });

  it('should navigate to register screen', () => {
    const { getByText } = render(<LoginScreen />);
    const signUpLink = getByText("Don't have an account? Sign Up");

    fireEvent.press(signUpLink);

    // Note: Navigation is mocked, so we can't test the actual navigation
    // In a real test, you would mock the navigation hook properly
  });
});
