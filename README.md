# TallyThis - TikTok-Style Polling & Consensus App

A React Native app built with Expo that allows users to create and participate in interactive polls with a TikTok-style vertical feed experience.

## Features

- **TikTok-style Feed**: Vertical, full-screen media with swipeable polls
- **Multiple Poll Types**: Binary, multiple choice, and open-ended polls
- **Real-time Voting**: Optimistic updates with live result updates
- **Workspaces**: Create and join topic-based communities
- **Hashtags**: Discover content through trending hashtags
- **Authentication**: Email/password and magic link authentication
- **Media Support**: Images and videos with carousel support

## Tech Stack

- **Frontend**: React Native + Expo
- **Navigation**: React Navigation v6
- **Styling**: NativeWind (Tailwind CSS)
- **State Management**: Zustand
- **Animations**: React Native Reanimated v3
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **Media**: React Native Video, Fast Image, Expo Image Picker

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TallyThis_RN
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project
   - Copy the database migrations from `supabase/migrations/` and run them in your Supabase SQL editor
   - Get your project URL and anon key from the Supabase dashboard

4. **Configure environment variables**
   Update `src/services/supabase.ts` with your Supabase credentials:
   ```typescript
   const supabaseUrl = 'YOUR_SUPABASE_URL';
   const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Run on device/simulator**
   - Install Expo Go app on your phone
   - Scan the QR code from the terminal
   - Or press `i` for iOS simulator, `a` for Android emulator

## Database Schema

The app uses a PostgreSQL database with the following key tables:

- `app_user`: User profiles and authentication
- `poll`: Poll metadata and settings
- `poll_option`: Poll choices for binary/multiple choice polls
- `vote_session`: User voting sessions (one per user per poll)
- `vote`: Individual votes
- `dynamic_answer`: Open-ended poll responses
- `workspace`: Topic-based communities
- `media_asset`: Images and videos
- `hashtag`: Discoverable tags

## Project Structure

```
src/
├── components/          # Reusable UI components
├── screens/            # Screen components
│   ├── auth/          # Authentication screens
│   └── main/          # Main app screens
├── navigation/         # Navigation configuration
├── store/             # Zustand state management
├── services/          # API and external services
├── types/             # TypeScript type definitions
├── utils/             # Utility functions
└── hooks/             # Custom React hooks

supabase/
└── migrations/        # Database schema and migrations
```

## Development Roadmap

### Completed ✅
- [x] Project scaffolding with Expo and TypeScript
- [x] Navigation setup with React Navigation
- [x] Basic UI screens (Auth, Feed, Create, Search, Profile, Workspaces)
- [x] Database schema with RLS policies
- [x] State management with Zustand
- [x] NativeWind styling configuration

### In Progress 🚧
- [ ] Supabase integration and authentication
- [ ] Real-time voting system
- [ ] Media upload and processing
- [ ] Poll creation wizard

### Planned 📋
- [ ] TikTok-style vertical feed with autoplay
- [ ] Workspace management
- [ ] Hashtag search and trending
- [ ] Push notifications
- [ ] Analytics integration (PostHog)
- [ ] Performance optimization

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by TikTok's engaging vertical feed experience
- Built following the comprehensive PRD specification
- Uses modern React Native best practices and performance optimizations
