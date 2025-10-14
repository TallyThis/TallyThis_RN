-- TallyThis Database Schema
-- Based on PRD v2 specification

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- USERS & PROFILES
CREATE TABLE app_user (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL CHECK (length(username) BETWEEN 3 AND 30),
  avatar_url TEXT,
  bio TEXT,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- FOLLOWS
CREATE TABLE user_follow (
  follower_id UUID REFERENCES app_user(id) ON DELETE CASCADE,
  following_id UUID REFERENCES app_user(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (follower_id, following_id)
);

-- WORKSPACES
CREATE TABLE workspace (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID REFERENCES app_user(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  avatar_url TEXT,
  is_public BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE workspace_sub (
  user_id UUID REFERENCES app_user(id) ON DELETE CASCADE,
  workspace_id UUID REFERENCES workspace(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (user_id, workspace_id)
);

-- MEDIA
CREATE TYPE media_kind AS ENUM ('video','image');
CREATE TABLE media_asset (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES app_user(id) ON DELETE SET NULL,
  kind media_kind NOT NULL,
  url TEXT NOT NULL,
  width INT, 
  height INT, 
  duration_seconds INT,
  poster_url TEXT, 
  storyboard_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- POLLS
CREATE TYPE poll_kind AS ENUM ('binary','multiple_choice','dynamic');
CREATE TABLE poll (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID REFERENCES app_user(id) ON DELETE CASCADE,
  workspace_id UUID REFERENCES workspace(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  kind poll_kind NOT NULL,
  allow_multi BOOLEAN DEFAULT false,
  is_public BOOLEAN DEFAULT true,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Poll ↔ Media (ordered, supports carousels)
CREATE TABLE poll_media (
  poll_id UUID REFERENCES poll(id) ON DELETE CASCADE,
  media_id UUID REFERENCES media_asset(id) ON DELETE CASCADE,
  idx INT NOT NULL,
  PRIMARY KEY (poll_id, media_id)
);

-- OPTIONS (for binary/multi)
CREATE TABLE poll_option (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_id UUID REFERENCES poll(id) ON DELETE CASCADE,
  option_text TEXT NOT NULL,
  idx INT NOT NULL
);

-- HASHTAGS
CREATE TABLE hashtag (
  tag TEXT PRIMARY KEY
);

CREATE TABLE poll_hashtag (
  poll_id UUID REFERENCES poll(id) ON DELETE CASCADE,
  tag TEXT REFERENCES hashtag(tag) ON DELETE CASCADE,
  PRIMARY KEY (poll_id, tag)
);

-- VOTES
-- We use vote_session per poll to enforce single vs multi
CREATE TABLE vote_session (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES app_user(id) ON DELETE CASCADE,
  poll_id UUID REFERENCES poll(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (user_id, poll_id)
);

CREATE TABLE vote (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vote_session_id UUID REFERENCES vote_session(id) ON DELETE CASCADE,
  poll_option_id UUID REFERENCES poll_option(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (vote_session_id, poll_option_id)
);

-- DYNAMIC ANSWERS (open‑ended)
CREATE TABLE dynamic_answer (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_id UUID REFERENCES poll(id) ON DELETE CASCADE,
  user_id UUID REFERENCES app_user(id) ON DELETE CASCADE,
  raw_text TEXT NOT NULL,
  norm_text TEXT NOT NULL, -- normalized (lowercased, trimmed, alias‑mapped)
  created_at TIMESTAMPTZ DEFAULT now()
);

-- MATERIALIZED TOPS (for fast analytics)
CREATE MATERIALIZED VIEW mv_dynamic_top AS
SELECT poll_id, norm_text, count(*) as cnt
FROM dynamic_answer
GROUP BY poll_id, norm_text;

-- COUNTERS (optional, maintained via triggers or jobs)
CREATE TABLE counters (
  entity TEXT NOT NULL,
  id UUID NOT NULL,
  k TEXT NOT NULL,
  v BIGINT NOT NULL DEFAULT 0,
  PRIMARY KEY (entity, id, k)
);

-- INDEXES for performance
CREATE INDEX idx_poll_creator ON poll(creator_id, created_at DESC);
CREATE INDEX idx_poll_workspace ON poll(workspace_id, created_at DESC);
CREATE INDEX idx_poll_public ON poll(is_public, created_at DESC);
CREATE INDEX idx_vote_session_user ON vote_session(user_id, poll_id);
CREATE INDEX idx_poll_option_poll ON poll_option(poll_id, idx);
CREATE INDEX idx_ph_tag ON poll_hashtag(tag);
CREATE INDEX idx_dynamic_answer_poll_norm ON dynamic_answer(poll_id, norm_text);
CREATE INDEX idx_media_owner ON media_asset(owner_id, created_at DESC);

-- Helper views for common queries
CREATE VIEW v_poll_option_tally AS
SELECT po.id as option_id, po.poll_id, po.option_text, po.idx,
       count(v.id) as votes
FROM poll_option po
LEFT JOIN vote v ON v.poll_option_id = po.id
GROUP BY po.id, po.poll_id, po.option_text, po.idx;

-- RPC to broadcast (if using pg_notify)
CREATE OR REPLACE FUNCTION notify_poll_vote(p_poll_id UUID)
RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  PERFORM pg_notify('poll_votes', p_poll_id::text);
END; $$;

-- Function to normalize dynamic answers
CREATE OR REPLACE FUNCTION normalize_text(input_text TEXT)
RETURNS TEXT LANGUAGE plpgsql AS $$
BEGIN
  -- Basic normalization: lowercase, trim, collapse whitespace
  RETURN regexp_replace(trim(lower(input_text)), '\s+', ' ', 'g');
END; $$;
