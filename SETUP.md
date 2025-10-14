# TallyThis Setup Guide

This guide will help you set up the TallyThis app for development.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Expo CLI (`npm install -g @expo/cli`)
- Supabase account (free tier available)
- iOS Simulator (Mac) or Android Emulator (optional, can use physical device)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Wait for the project to be ready (2-3 minutes)

2. **Run Database Migrations**
   - Go to your Supabase project dashboard
   - Navigate to SQL Editor
   - Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
   - Click "Run" to create the database schema
   - Repeat for `002_rls_policies.sql` and `003_seed_data.sql`

3. **Get Your Credentials**
   - Go to Settings > API
   - Copy your Project URL and anon/public key

### 3. Configure Environment

Update `src/services/supabase.ts` with your Supabase credentials:

```typescript
// Replace these with your actual Supabase values
const supabaseUrl = 'https://your-project-ref.supabase.co';
const supabaseAnonKey = 'your-anon-key-here';
```

### 4. Start Development Server

```bash
npm start
```

This will start the Expo development server. You'll see a QR code in your terminal.

### 5. Run on Device/Simulator

**Option 1: Physical Device**
- Install Expo Go app from App Store/Google Play
- Scan the QR code with your camera (iOS) or Expo Go app (Android)

**Option 2: iOS Simulator (Mac only)**
- Press `i` in the terminal to open iOS Simulator

**Option 3: Android Emulator**
- Start your Android emulator
- Press `a` in the terminal to run on Android

## Project Structure

```
TallyThis_RN/
├── src/
│   ├── components/     # Reusable UI components
│   ├── screens/        # Screen components
│   │   ├── auth/      # Login, Register screens
│   │   └── main/      # Feed, Create, Profile screens
│   ├── navigation/     # Navigation setup
│   ├── store/         # Zustand state management
│   ├── services/      # API services (Supabase)
│   ├── types/         # TypeScript definitions
│   ├── utils/         # Helper functions
│   └── config/        # App configuration
├── supabase/
│   └── migrations/    # Database schema files
└── App.tsx           # Main app entry point
```

## Key Features Implemented

✅ **Authentication System**
- Login/Register screens
- Magic link support (ready for implementation)
- User profile management

✅ **Navigation**
- Tab-based navigation
- Stack navigation for auth flow
- Type-safe navigation

✅ **UI Screens**
- TikTok-style feed (mock data)
- Poll creation wizard
- Search and discovery
- Workspace management
- User profiles

✅ **Database Schema**
- Complete PostgreSQL schema
- Row Level Security (RLS) policies
- Sample seed data

✅ **State Management**
- Zustand stores for auth and feed
- Optimistic updates ready

## Next Steps

1. **Connect to Real Data**
   - Update Supabase service configuration
   - Implement actual API calls
   - Replace mock data with real data

2. **Add Real-time Features**
   - Implement Supabase realtime subscriptions
   - Add live voting updates
   - Real-time poll results

3. **Media Handling**
   - Implement image/video upload
   - Add media processing
   - Optimize for performance

4. **Polish UI/UX**
   - Add animations with Reanimated
   - Implement smooth gestures
   - Add loading states and error handling

## Troubleshooting

### Common Issues

**Metro bundler errors**
```bash
npx expo start --clear
```

**Dependencies conflicts**
```bash
rm -rf node_modules
npm install
```

**iOS Simulator issues**
```bash
npx expo run:ios
```

**Android Emulator issues**
```bash
npx expo run:android
```

### Getting Help

- Check the [Expo documentation](https://docs.expo.dev/)
- Review [React Navigation docs](https://reactnavigation.org/)
- Supabase docs: [supabase.com/docs](https://supabase.com/docs)

## Development Tips

1. **Use TypeScript**: All components are typed for better development experience
2. **Follow PRD**: The Product Requirements Document guides all features
3. **Test on Real Devices**: Always test on actual devices for best performance
4. **Use Expo Dev Tools**: Access via `j` in terminal for debugging
5. **Hot Reloading**: Changes are reflected instantly during development

## Production Deployment

When ready for production:

1. **Build for App Stores**
   ```bash
   npx eas build --platform all
   ```

2. **Configure Environment Variables**
   - Set production Supabase credentials
   - Configure analytics keys
   - Set up push notifications

3. **Submit to Stores**
   ```bash
   npx eas submit --platform all
   ```

Happy coding! 🚀
