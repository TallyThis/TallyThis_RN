// Core types for TallyThis app based on PRD

export interface User {
  id: string;
  email: string;
  username: string;
  avatarUrl?: string;
  bio?: string;
  isVerified: boolean;
  createdAt: string;
}

export interface Workspace {
  id: string;
  creatorId: string;
  name: string;
  description?: string;
  avatarUrl?: string;
  isPublic: boolean;
  createdAt: string;
}

export interface MediaAsset {
  id: string;
  ownerId: string;
  kind: 'video' | 'image';
  url: string;
  width?: number;
  height?: number;
  durationSeconds?: number;
  posterUrl?: string;
  storyboardUrl?: string;
  createdAt: string;
}

export interface Poll {
  id: string;
  creatorId: string;
  workspaceId?: string;
  title: string;
  description?: string;
  kind: 'binary' | 'multiple_choice' | 'dynamic';
  allowMulti: boolean;
  isPublic: boolean;
  expiresAt?: string;
  createdAt: string;
}

export interface PollOption {
  id: string;
  pollId: string;
  optionText: string;
  idx: number;
}

export interface VoteSession {
  id: string;
  userId: string;
  pollId: string;
  createdAt: string;
}

export interface Vote {
  id: string;
  voteSessionId: string;
  pollOptionId: string;
  createdAt: string;
}

export interface DynamicAnswer {
  id: string;
  pollId: string;
  userId: string;
  rawText: string;
  normText: string;
  createdAt: string;
}

export interface Hashtag {
  tag: string;
}

// Client-facing DTOs
export interface PollDto {
  id: string;
  title: string;
  description?: string;
  kind: 'binary' | 'multiple_choice' | 'dynamic';
  allowMulti: boolean;
  expiresAt?: string;
  media: MediaAsset[];
  hashtags: string[];
  isPublic: boolean;
  creator: Pick<User, 'id' | 'username' | 'avatarUrl' | 'isVerified'>;
  workspace?: Pick<Workspace, 'id' | 'name' | 'avatarUrl'>;
  options?: (PollOption & { voteCount?: number; pct?: number })[];
  userHasVoted?: boolean;
  totalVotes?: number;
}

export interface VoteRequest {
  pollId: string;
  optionIds: string[];
}

export interface DynamicAnswerRequest {
  pollId: string;
  answerText: string;
}

export interface FeedFilters {
  cursor?: string;
  tags?: string[];
  workspace?: string;
  limit?: number;
}

export interface AnalyticsData {
  totalVotes: number;
  uniqueVoters: number;
  options: Array<{
    id: string;
    text: string;
    count: number;
    percentage: number;
  }>;
  dynamicAnswers?: Array<{
    text: string;
    count: number;
    percentage: number;
  }>;
  recentAnswers?: DynamicAnswer[];
}

// Navigation types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  Feed: undefined;
  Search: undefined;
  Create: undefined;
  Workspaces: undefined;
  Profile: undefined;
};

export type FeedStackParamList = {
  FeedScreen: undefined;
  PollDetail: { pollId: string };
  UserProfile: { userId: string };
  WorkspaceDetail: { workspaceId: string };
};

// Store types
export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface FeedState {
  polls: PollDto[];
  isLoading: boolean;
  hasMore: boolean;
  cursor?: string;
  refreshing: boolean;
}

export interface UploadQueueItem {
  id: string;
  type: 'image' | 'video';
  uri: string;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  progress: number;
  error?: string;
}
