-- Row Level Security (RLS) Policies for TallyThis
-- Based on PRD security requirements

-- Enable RLS on all tables
ALTER TABLE app_user ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_follow ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_sub ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_asset ENABLE ROW LEVEL SECURITY;
ALTER TABLE poll ENABLE ROW LEVEL SECURITY;
ALTER TABLE poll_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE poll_option ENABLE ROW LEVEL SECURITY;
ALTER TABLE poll_hashtag ENABLE ROW LEVEL SECURITY;
ALTER TABLE hashtag ENABLE ROW LEVEL SECURITY;
ALTER TABLE vote_session ENABLE ROW LEVEL SECURITY;
ALTER TABLE vote ENABLE ROW LEVEL SECURITY;
ALTER TABLE dynamic_answer ENABLE ROW LEVEL SECURITY;
ALTER TABLE counters ENABLE ROW LEVEL SECURITY;

-- APP_USER policies
-- Users can read public profile fields of all users
CREATE POLICY "read_profiles" ON app_user
FOR SELECT USING (true);

-- Users can update only their own profile
CREATE POLICY "update_self" ON app_user
FOR UPDATE USING (auth.uid() = id);

-- Users can insert their own profile (during signup)
CREATE POLICY "insert_self" ON app_user
FOR INSERT WITH CHECK (auth.uid() = id);

-- USER_FOLLOW policies
-- Users can read all follow relationships
CREATE POLICY "read_follows" ON user_follow
FOR SELECT USING (true);

-- Users can follow/unfollow others
CREATE POLICY "manage_own_follows" ON user_follow
FOR ALL USING (auth.uid() = follower_id);

-- WORKSPACE policies
-- Read: public workspaces for everyone; private only to creator and members
CREATE POLICY "read_public_workspaces" ON workspace
FOR SELECT USING (is_public = true);

CREATE POLICY "read_private_workspace_creator" ON workspace
FOR SELECT USING (creator_id = auth.uid());

CREATE POLICY "read_private_workspace_member" ON workspace
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM workspace_sub ws
    WHERE ws.workspace_id = workspace.id AND ws.user_id = auth.uid()
  )
);

-- Insert/update: creator only
CREATE POLICY "insert_workspace" ON workspace
FOR INSERT WITH CHECK (creator_id = auth.uid());

CREATE POLICY "update_workspace" ON workspace
FOR UPDATE USING (creator_id = auth.uid());

-- WORKSPACE_SUB policies
-- Users can read workspace subscriptions
CREATE POLICY "read_workspace_subs" ON workspace_sub
FOR SELECT USING (true);

-- Users can manage their own subscriptions
CREATE POLICY "manage_own_workspace_subs" ON workspace_sub
FOR ALL USING (auth.uid() = user_id);

-- MEDIA_ASSET policies
-- Users can read all media (for public polls)
CREATE POLICY "read_media" ON media_asset
FOR SELECT USING (true);

-- Users can manage their own media
CREATE POLICY "manage_own_media" ON media_asset
FOR ALL USING (auth.uid() = owner_id);

-- POLL policies
-- Read: public polls for everyone; private only to creator and workspace members
CREATE POLICY "read_public_polls" ON poll
FOR SELECT USING (is_public = true);

CREATE POLICY "read_private_poll_creator" ON poll
FOR SELECT USING (creator_id = auth.uid());

CREATE POLICY "read_private_poll_workspace_member" ON poll
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM workspace_sub ws
    WHERE ws.workspace_id = poll.workspace_id AND ws.user_id = auth.uid()
  )
);

-- Insert/update: creator only
CREATE POLICY "insert_poll" ON poll
FOR INSERT WITH CHECK (creator_id = auth.uid());

CREATE POLICY "update_poll" ON poll
FOR UPDATE USING (creator_id = auth.uid());

-- POLL_MEDIA policies
-- Read: follows poll visibility
CREATE POLICY "read_poll_media" ON poll_media
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM poll p
    WHERE p.id = poll_media.poll_id
      AND (
        p.is_public
        OR p.creator_id = auth.uid()
        OR EXISTS (
          SELECT 1 FROM workspace_sub ws 
          WHERE ws.workspace_id = p.workspace_id AND ws.user_id = auth.uid()
        )
      )
  )
);

-- Insert: poll creator only
CREATE POLICY "insert_poll_media" ON poll_media
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM poll p
    WHERE p.id = poll_media.poll_id AND p.creator_id = auth.uid()
  )
);

-- POLL_OPTION policies
-- Read: follows poll visibility
CREATE POLICY "read_poll_options" ON poll_option
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM poll p
    WHERE p.id = poll_option.poll_id
      AND (
        p.is_public
        OR p.creator_id = auth.uid()
        OR EXISTS (
          SELECT 1 FROM workspace_sub ws 
          WHERE ws.workspace_id = p.workspace_id AND ws.user_id = auth.uid()
        )
      )
  )
);

-- Insert: poll creator only
CREATE POLICY "insert_poll_option" ON poll_option
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM poll p
    WHERE p.id = poll_option.poll_id AND p.creator_id = auth.uid()
  )
);

-- HASHTAG policies
-- Everyone can read hashtags
CREATE POLICY "read_hashtags" ON hashtag
FOR SELECT USING (true);

-- POLL_HASHTAG policies
-- Read: follows poll visibility
CREATE POLICY "read_poll_hashtags" ON poll_hashtag
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM poll p
    WHERE p.id = poll_hashtag.poll_id
      AND (
        p.is_public
        OR p.creator_id = auth.uid()
        OR EXISTS (
          SELECT 1 FROM workspace_sub ws 
          WHERE ws.workspace_id = p.workspace_id AND ws.user_id = auth.uid()
        )
      )
  )
);

-- Insert: poll creator only
CREATE POLICY "insert_poll_hashtag" ON poll_hashtag
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM poll p
    WHERE p.id = poll_hashtag.poll_id AND p.creator_id = auth.uid()
  )
);

-- VOTE_SESSION policies
-- Users can manage their own vote sessions
CREATE POLICY "manage_own_vote_sessions" ON vote_session
FOR ALL USING (auth.uid() = user_id);

-- VOTE policies
-- Read: votes are visible based on poll visibility
CREATE POLICY "read_votes_by_poll_visibility" ON vote
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM vote_session vs
    JOIN poll p ON p.id = vs.poll_id
    WHERE vs.id = vote.vote_session_id
      AND (
        p.is_public
        OR p.creator_id = auth.uid()
        OR EXISTS (
          SELECT 1 FROM workspace_sub ws 
          WHERE ws.workspace_id = p.workspace_id AND ws.user_id = auth.uid()
        )
      )
  )
);

-- Insert: users can vote on polls they have access to
CREATE POLICY "insert_vote_within_session" ON vote
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM vote_session vs
    JOIN poll_option po ON po.id = vote.poll_option_id
    WHERE vs.id = vote.vote_session_id 
      AND po.poll_id = vs.poll_id 
      AND vs.user_id = auth.uid()
  )
);

-- DYNAMIC_ANSWER policies
-- Read: answers are visible based on poll visibility
CREATE POLICY "read_answers_by_poll_visibility" ON dynamic_answer
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM poll p
    WHERE p.id = dynamic_answer.poll_id
      AND (
        p.is_public
        OR p.creator_id = auth.uid()
        OR EXISTS (
          SELECT 1 FROM workspace_sub ws 
          WHERE ws.workspace_id = p.workspace_id AND ws.user_id = auth.uid()
        )
      )
  )
);

-- Insert: users can answer polls they have access to
CREATE POLICY "insert_own_answers" ON dynamic_answer
FOR INSERT WITH CHECK (
  auth.uid() = user_id AND
  EXISTS (
    SELECT 1 FROM poll p
    WHERE p.id = dynamic_answer.poll_id
      AND (
        p.is_public
        OR p.creator_id = auth.uid()
        OR EXISTS (
          SELECT 1 FROM workspace_sub ws 
          WHERE ws.workspace_id = p.workspace_id AND ws.user_id = auth.uid()
        )
      )
  )
);

-- COUNTERS policies
-- Read: everyone can read counters
CREATE POLICY "read_counters" ON counters
FOR SELECT USING (true);

-- Insert/Update: only service role (for background jobs)
-- This would typically be handled by service role, not RLS
