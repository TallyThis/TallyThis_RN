import { create } from 'zustand';
import { PollDto, FeedState, FeedFilters } from '../types';
import { pollService } from '../services/polls';

interface FeedStore extends FeedState {
  // Actions
  setPolls: (polls: PollDto[]) => void;
  addPolls: (polls: PollDto[]) => void;
  setLoading: (loading: boolean) => void;
  setRefreshing: (refreshing: boolean) => void;
  setHasMore: (hasMore: boolean) => void;
  setCursor: (cursor: string | undefined) => void;
  updatePollVote: (pollId: string, optionIds: string[]) => void;
  clearFeed: () => void;
  loadPolls: () => Promise<void>;
  refreshPolls: () => Promise<void>;
  loadMorePolls: () => Promise<void>;
}

export const useFeedStore = create<FeedStore>((set, get) => ({
  // Initial state
  polls: [],
  isLoading: false,
  hasMore: true,
  cursor: undefined,
  refreshing: false,

  // Actions
  setPolls: (polls) => set({ polls }),

  addPolls: (newPolls) => {
    const { polls } = get();
    // Deduplicate polls by ID
    const existingIds = new Set(polls.map(p => p.id));
    const uniqueNewPolls = newPolls.filter(p => !existingIds.has(p.id));
    set({ polls: [...polls, ...uniqueNewPolls] });
  },

  setLoading: (isLoading) => set({ isLoading }),

  setRefreshing: (refreshing) => set({ refreshing }),

  setHasMore: (hasMore) => set({ hasMore }),

  setCursor: (cursor) => set({ cursor }),

  updatePollVote: (pollId: string, optionIds: string[]) => {
    const { polls } = get();
    const updatedPolls = polls.map(poll => {
      if (poll.id === pollId) {
        // Update vote counts optimistically
        const updatedOptions = poll.options?.map(option => {
          const isSelected = optionIds.includes(option.id);
          const currentCount = option.voteCount || 0;
          return {
            ...option,
            voteCount: isSelected ? currentCount + 1 : currentCount,
          };
        });

        // Calculate percentages
        const totalVotes = updatedOptions?.reduce((sum, opt) => sum + (opt.voteCount || 0), 0) || 0;
        const optionsWithPercentages = updatedOptions?.map(option => ({
          ...option,
          pct: totalVotes > 0 ? Math.round((option.voteCount || 0) / totalVotes * 100) : 0,
        }));

        return {
          ...poll,
          options: optionsWithPercentages,
          userHasVoted: true,
          totalVotes: totalVotes,
        };
      }
      return poll;
    });

    set({ polls: updatedPolls });
  },

  clearFeed: () => set({ 
    polls: [], 
    cursor: undefined, 
    hasMore: true 
  }),

  loadPolls: async () => {
    const { isLoading, polls } = get();
    if (isLoading) return;

    // Only load if we don't have polls already
    if (polls.length > 0) {
      console.log('Feed store: Already have polls, skipping load');
      return;
    }

    console.log('Feed store: Loading initial polls...');
    set({ isLoading: true });
    
    try {
      const { polls: newPolls, nextCursor } = await pollService.getPolls(10, undefined);
      console.log('Feed store: Loaded', newPolls.length, 'polls');
      
      set({ 
        polls: newPolls,
        cursor: nextCursor,
        hasMore: newPolls.length === 10,
        isLoading: false 
      });
    } catch (error) {
      console.error('Error loading polls:', error);
      set({ 
        isLoading: false,
        hasMore: false
      });
    }
  },

  refreshPolls: async () => {
    const { setRefreshing, clearFeed, loadPolls } = get();
    
    setRefreshing(true);
    clearFeed();
    await loadPolls();
    setRefreshing(false);
  },

  loadMorePolls: async () => {
    const { hasMore, isLoading, cursor } = get();
    if (!hasMore || isLoading) return;

    set({ isLoading: true });
    
    try {
      const { polls: newPolls, nextCursor } = await pollService.getPolls(10, cursor);
      
      const { polls: existingPolls } = get();
      const updatedPolls = [...existingPolls, ...newPolls];

      set({ 
        polls: updatedPolls,
        cursor: nextCursor,
        hasMore: newPolls.length === 10,
        isLoading: false 
      });
    } catch (error) {
      console.error('Error loading more polls:', error);
      set({ isLoading: false });
    }
  },
}));
