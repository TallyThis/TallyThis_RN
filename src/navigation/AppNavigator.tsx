import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { useAuthStore } from '../store/authStore';

// Import screens
import LoadingScreen from '../screens/LoadingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import MainTabNavigator from './MainTabNavigator';

const Stack = createNativeStackNavigator();

// Wrapper to add error boundary to each screen
const withErrorBoundary = (Component: any, screenName: string) => {
  return (props: any) => (
    <ErrorBoundary>
      <Component {...props} />
    </ErrorBoundary>
  );
};

export default function AppNavigator() {
  const { isLoading, isAuthenticated, initialize } = useAuthStore();

  useEffect(() => {
    console.log('AppNavigator mounted - initializing auth...');
    // Initialize authentication state listener
    initialize();
  }, [initialize]);

  console.log('AppNavigator render - isLoading:', isLoading, 'isAuthenticated:', isAuthenticated);

  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Loading"
        screenOptions={{ headerShown: false }}
      >
        {isLoading ? (
          // Show loading screen while checking auth
          <Stack.Screen 
            name="Loading" 
            component={withErrorBoundary(LoadingScreen, 'LoadingScreen')}
          />
        ) : isAuthenticated ? (
          // User is authenticated, show main app with tabs
          <Stack.Screen 
            name="Main" 
            component={withErrorBoundary(MainTabNavigator, 'MainTabNavigator')}
          />
        ) : (
          // User is not authenticated, show auth screens
          <>
            <Stack.Screen 
              name="Login" 
              component={withErrorBoundary(LoginScreen, 'LoginScreen')}
            />
            <Stack.Screen 
              name="Register" 
              component={withErrorBoundary(RegisterScreen, 'RegisterScreen')}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
