import React from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from '../AppNavigator';
import { useAuthStore } from '../../store/authStore';

// Mock the auth store
const mockUseAuthStore = jest.fn();
jest.mock('../../store/authStore', () => ({
  useAuthStore: mockUseAuthStore,
}));

// Mock the screens
jest.mock('../../screens/LoadingScreen', () => {
  const { Text } = require('react-native');
  return function MockLoadingScreen() {
    return <Text>Loading Screen</Text>;
  };
});

jest.mock('../../screens/auth/LoginScreen', () => {
  const { Text } = require('react-native');
  return function MockLoginScreen() {
    return <Text>Login Screen</Text>;
  };
});

jest.mock('../../screens/main/FeedScreen', () => {
  const { Text } = require('react-native');
  return function MockFeedScreen() {
    return <Text>Feed Screen</Text>;
  };
});

describe('AppNavigator', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render loading screen when isLoading is true', () => {
    mockUseAuthStore.mockReturnValue({
      isLoading: true,
      isAuthenticated: false,
    });

    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(getByText('Loading Screen')).toBeTruthy();
  });

  it('should render login screen when not authenticated', () => {
    mockUseAuthStore.mockReturnValue({
      isLoading: false,
      isAuthenticated: false,
    });

    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(getByText('Login Screen')).toBeTruthy();
  });

  it('should render main app when authenticated', () => {
    mockUseAuthStore.mockReturnValue({
      isLoading: false,
      isAuthenticated: true,
    });

    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(getByText('Feed Screen')).toBeTruthy();
  });

  it('should show loading screen during authentication check', () => {
    mockUseAuthStore.mockReturnValue({
      isLoading: true,
      isAuthenticated: false,
    });

    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(getByText('Loading Screen')).toBeTruthy();
  });
});
