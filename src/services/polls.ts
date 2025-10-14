import { supabase } from './supabase';
import { PollDto, PollOption } from '../types';

export class PollService {
  async getPolls(limit: number = 10, cursor?: string): Promise<{ polls: PollDto[], nextCursor?: string }> {
    let query = supabase
      .from('poll')
      .select(`
        *,
        creator:app_user!creator_id (
          id,
          username,
          avatar_url,
          is_verified
        ),
        options:poll_option (
          id,
          poll_id,
          option_text,
          idx
        ),
        media:poll_media (
          media:media_asset!media_id (
            id,
            owner_id,
            kind,
            url,
            width,
            height,
            duration_seconds,
            poster_url,
            storyboard_url,
            created_at
          )
        ),
        hashtags:poll_hashtag (
          tag
        )
      `)
      .eq('is_public', true)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (cursor) {
      query = query.lt('created_at', cursor);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching polls:', error);
      throw error;
    }

    if (!data) {
      return { polls: [], nextCursor: undefined };
    }

    // Transform the data to match our PollDto interface
    const polls: PollDto[] = data.map(poll => {
      if (!poll) {
        console.warn('Null poll in data array, skipping');
        return null;
      }
      // Get vote counts for each option
      const optionsWithVotes = poll.options?.map(option => ({
        id: option?.id || '',
        pollId: option?.poll_id || poll.id,
        optionText: option?.option_text || '',
        idx: option?.idx || 0,
        voteCount: 0, // We'll fetch this separately for now
        pct: 0,
      })).filter(opt => opt.id) || [];

      return {
        id: poll.id,
        title: poll.title,
        description: poll.description,
        kind: poll.kind,
        allowMulti: poll.allow_multi,
        expiresAt: poll.expires_at,
        isPublic: poll.is_public,
        creator: {
          id: poll.creator?.id || 'unknown',
          username: poll.creator?.username || 'Unknown User',
          avatarUrl: poll.creator?.avatar_url || null,
          isVerified: poll.creator?.is_verified || false,
        },
        options: optionsWithVotes,
        media: poll.media?.map(pm => pm?.media).filter(Boolean) || [],
        hashtags: poll.hashtags?.map(ph => ph?.tag).filter(Boolean) || [],
        userHasVoted: false, // We'll check this separately
        totalVotes: 0,
      };
    }).filter(Boolean) as PollDto[];

    // Get the next cursor (timestamp of the last poll from original data)
    const nextCursor = data.length > 0 ? data[data.length - 1]?.created_at : undefined;

    return { polls, nextCursor };
  }

  async getPollById(pollId: string): Promise<PollDto | null> {
    const { data, error } = await supabase
      .from('poll')
      .select(`
        *,
        creator:app_user!creator_id (
          id,
          username,
          avatar_url,
          is_verified
        ),
        options:poll_option (
          id,
          poll_id,
          option_text,
          idx
        ),
        media:poll_media (
          media:media_asset!media_id (
            id,
            owner_id,
            kind,
            url,
            width,
            height,
            duration_seconds,
            poster_url,
            storyboard_url,
            created_at
          )
        ),
        hashtags:poll_hashtag (
          tag
        )
      `)
      .eq('id', pollId)
      .single();

    if (error) {
      console.error('Error fetching poll:', error);
      return null;
    }

    if (!data) return null;

    // Transform to PollDto
    const poll: PollDto = {
      id: data.id,
      title: data.title,
      description: data.description,
      kind: data.kind,
      allowMulti: data.allow_multi,
      expiresAt: data.expires_at,
      isPublic: data.is_public,
      creator: {
        id: data.creator?.id || 'unknown',
        username: data.creator?.username || 'Unknown User',
        avatarUrl: data.creator?.avatar_url || null,
        isVerified: data.creator?.is_verified || false,
      },
      options: data.options?.map(option => ({
        id: option?.id || '',
        pollId: option?.poll_id || data.id,
        optionText: option?.option_text || '',
        idx: option?.idx || 0,
        voteCount: 0,
        pct: 0,
      })).filter(opt => opt.id) || [],
      media: data.media?.map(pm => pm?.media).filter(Boolean) || [],
      hashtags: data.hashtags?.map(ph => ph?.tag).filter(Boolean) || [],
      userHasVoted: false,
      totalVotes: 0,
    };

    return poll;
  }

  async createPoll(poll: {
    title: string;
    description?: string;
    kind: 'binary' | 'multiple_choice' | 'dynamic';
    allowMulti: boolean;
    options: string[];
    hashtags?: string[];
    mediaIds?: string[];
    workspaceId?: string;
  }): Promise<PollDto> {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('Not authenticated');
    }

    // Create the poll
    const { data: pollData, error: pollError } = await supabase
      .from('poll')
      .insert({
        creator_id: user.id,
        workspace_id: poll.workspaceId,
        title: poll.title,
        description: poll.description,
        kind: poll.kind,
        allow_multi: poll.allowMulti,
        is_public: !poll.workspaceId, // Public if no workspace
      })
      .select()
      .single();

    if (pollError) throw pollError;

    // Create poll options
    if (poll.options.length > 0) {
      const optionInserts = poll.options.map((optionText, idx) => ({
        poll_id: pollData.id,
        option_text: optionText,
        idx,
      }));

      const { error: optionsError } = await supabase
        .from('poll_option')
        .insert(optionInserts);

      if (optionsError) throw optionsError;
    }

    // Link hashtags
    if (poll.hashtags && poll.hashtags.length > 0) {
      const hashtagInserts = poll.hashtags.map(tag => ({
        poll_id: pollData.id,
        tag,
      }));

      const { error: hashtagError } = await supabase
        .from('poll_hashtag')
        .insert(hashtagInserts);

      if (hashtagError) throw hashtagError;
    }

    // Link media
    if (poll.mediaIds && poll.mediaIds.length > 0) {
      const mediaInserts = poll.mediaIds.map((mediaId, idx) => ({
        poll_id: pollData.id,
        media_id: mediaId,
        idx,
      }));

      const { error: mediaError } = await supabase
        .from('poll_media')
        .insert(mediaInserts);

      if (mediaError) throw mediaError;
    }

    // Fetch the complete poll with all relations
    const completePoll = await this.getPollById(pollData.id);
    if (!completePoll) {
      throw new Error('Failed to fetch created poll');
    }

    return completePoll;
  }

  async voteOnPoll(pollId: string, optionIds: string[]): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('Not authenticated');
    }

    // Create a vote session
    const { data: sessionData, error: sessionError } = await supabase
      .from('vote_session')
      .insert({
        user_id: user.id,
        poll_id: pollId,
      })
      .select()
      .single();

    if (sessionError) throw sessionError;

    // Create votes for each option
    const voteInserts = optionIds.map(optionId => ({
      vote_session_id: sessionData.id,
      poll_option_id: optionId,
    }));

    const { error: votesError } = await supabase
      .from('vote')
      .insert(voteInserts);

    if (votesError) throw votesError;
  }

  async getUserVoteStatus(pollId: string): Promise<boolean> {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) return false;

    const { data, error } = await supabase
      .from('vote_session')
      .select('id')
      .eq('user_id', user.id)
      .eq('poll_id', pollId)
      .single();

    if (error && error.code !== 'PGRST116') {
      console.error('Error checking vote status:', error);
      return false;
    }

    return !!data;
  }

  async getPollVoteCounts(pollId: string): Promise<{ [optionId: string]: number }> {
    const { data, error } = await supabase
      .from('vote')
      .select(`
        poll_option_id,
        poll_option!inner(id)
      `)
      .eq('poll_option.poll_id', pollId);

    if (error) {
      console.error('Error fetching vote counts:', error);
      return {};
    }

    // Count votes per option
    const voteCounts: { [optionId: string]: number } = {};
    data?.forEach(vote => {
      const optionId = vote.poll_option_id;
      voteCounts[optionId] = (voteCounts[optionId] || 0) + 1;
    });

    return voteCounts;
  }
}

export const pollService = new PollService();
