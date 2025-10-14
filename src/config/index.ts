// Configuration constants for TallyThis app

export const CONFIG = {
  // App info
  APP_NAME: 'TallyThis',
  APP_VERSION: '1.0.0',
  
  // Supabase configuration
  SUPABASE: {
    URL: process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://njicfchrsqqaflpmlndq.supabase.co',
    ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5qaWNmY2hyc3FxYWZscG1sbmRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg1NjYzMTQsImV4cCI6MjA3NDE0MjMxNH0.W-PZYC2qoUnTg-fpbl-bRuRVVkyolJ62aHPw2LyLuRg',
  },
  
  // API endpoints
  API: {
    BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'https://your-api-domain.com',
  },
  
  // Media configuration
  MEDIA: {
    MAX_IMAGE_SIZE: 10 * 1024 * 1024, // 10MB
    MAX_VIDEO_SIZE: 100 * 1024 * 1024, // 100MB
    MAX_VIDEO_DURATION: 90, // 90 seconds
    SUPPORTED_IMAGE_FORMATS: ['image/jpeg', 'image/png', 'image/webp'],
    SUPPORTED_VIDEO_FORMATS: ['video/mp4', 'video/quicktime', 'video/x-msvideo'],
  },
  
  // Poll configuration
  POLL: {
    MAX_OPTIONS: 6,
    MAX_TITLE_LENGTH: 100,
    MAX_DESCRIPTION_LENGTH: 500,
    MAX_HASHTAGS: 10,
  },
  
  // Feed configuration
  FEED: {
    PAGE_SIZE: 10,
    PRELOAD_COUNT: 3,
    CACHE_SIZE: 50,
  },
  
  // Analytics
  ANALYTICS: {
    POSTHOG_KEY: process.env.EXPO_PUBLIC_POSTHOG_KEY,
    POSTHOG_HOST: process.env.EXPO_PUBLIC_POSTHOG_HOST || 'https://app.posthog.com',
  },
  
  // Push notifications
  NOTIFICATIONS: {
    ONESIGNAL_APP_ID: process.env.EXPO_PUBLIC_ONESIGNAL_APP_ID,
  },
  
  // Performance
  PERFORMANCE: {
    VIDEO_AUTOPLAY_DELAY: 500, // ms
    SWIPE_THRESHOLD: 50, // pixels
    DEBOUNCE_DELAY: 300, // ms
  },
} as const;

export default CONFIG;
