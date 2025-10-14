-- Seed data for TallyThis development and testing
-- Based on PRD requirements

-- Insert sample users
INSERT INTO app_user (id, email, username, bio, is_verified) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'alice@example.com', 'alice_dev', 'Full-stack developer passionate about React Native', true),
('550e8400-e29b-41d4-a716-446655440002', 'bob@example.com', 'bob_foodie', 'Food blogger and restaurant critic', false),
('550e8400-e29b-41d4-a716-446655440003', 'charlie@example.com', 'charlie_travel', 'Travel photographer and adventure seeker', true),
('550e8400-e29b-41d4-a716-446655440004', 'diana@example.com', 'diana_tech', 'Tech journalist covering AI and startups', false),
('550e8400-e29b-41d4-a716-446655440005', 'eve@example.com', 'eve_fashion', 'Fashion designer and style influencer', true);

-- Insert sample workspaces
INSERT INTO workspace (id, creator_id, name, description, is_public) VALUES
('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Tech Enthusiasts', 'Discussing the latest in technology and programming', true),
('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 'Food Lovers', 'Share your favorite recipes and restaurant finds', true),
('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 'Travel Community', 'Discover amazing places and share travel tips', true),
('660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', 'Fashion Forward', 'Latest trends and style discussions', true),
('660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', 'My Dev Team', 'Internal workspace for our development team', false);

-- Insert workspace subscriptions
INSERT INTO workspace_sub (user_id, workspace_id) VALUES
-- Tech Enthusiasts members
('550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001'),
('550e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440001'),
-- Food Lovers members
('550e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440002'),
('550e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440002'),
-- Travel Community members
('550e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440003'),
('550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440003'),
-- Fashion Forward members
('550e8400-e29b-41d4-a716-446655440005', '660e8400-e29b-41d4-a716-446655440004'),
-- My Dev Team members (private workspace)
('550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440005'),
('550e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440005');

-- Insert sample media assets
INSERT INTO media_asset (id, owner_id, kind, url, width, height) VALUES
('770e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'image', 'https://via.placeholder.com/400x600/3b82f6/ffffff?text=Code', 400, 600),
('770e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 'image', 'https://via.placeholder.com/400x600/ef4444/ffffff?text=Pizza', 400, 600),
('770e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 'image', 'https://via.placeholder.com/400x600/10b981/ffffff?text=Travel', 400, 600),
('770e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', 'image', 'https://via.placeholder.com/400x600/8b5cf6/ffffff?text=AI', 400, 600),
('770e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', 'image', 'https://via.placeholder.com/400x600/f59e0b/ffffff?text=Fashion', 400, 600);

-- Insert sample hashtags
INSERT INTO hashtag (tag) VALUES
('programming'), ('tech'), ('career'), ('learning'),
('food'), ('pizza'), ('debate'), ('cooking'),
('travel'), ('adventure'), ('photography'), ('wanderlust'),
('fashion'), ('style'), ('trends'), ('design'),
('ai'), ('machinelearning'), ('startups'), ('innovation'),
('javascript'), ('typescript'), ('react'), ('reactnative'), ('mobile'),
('webdev'), ('frontend'), ('backend'), ('fullstack');

-- Insert sample polls
INSERT INTO poll (id, creator_id, workspace_id, title, description, kind, allow_multi, is_public) VALUES
('880e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'Which programming language should I learn next?', 'I want to expand my skills but not sure which direction to go.', 'multiple_choice', false, true),
('880e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440002', 'Best pizza topping?', 'Settle this once and for all!', 'binary', false, true),
('880e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440003', 'Most beautiful travel destination?', 'Share your dream destinations', 'dynamic', false, true),
('880e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440004', 'Will AI replace developers?', 'The age-old question in tech', 'binary', false, true),
('880e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', '660e8400-e29b-41d4-a716-446655440004', 'Best fashion trend for 2024?', 'What style will dominate this year?', 'multiple_choice', true, true),
('880e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440005', 'Should we use TypeScript for our next project?', 'Internal team discussion', 'binary', false, false);

-- Link polls to media
INSERT INTO poll_media (poll_id, media_id, idx) VALUES
('880e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440001', 0),
('880e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440002', 0),
('880e8400-e29b-41d4-a716-446655440003', '770e8400-e29b-41d4-a716-446655440003', 0),
('880e8400-e29b-41d4-a716-446655440004', '770e8400-e29b-41d4-a716-446655440004', 0),
('880e8400-e29b-41d4-a716-446655440005', '770e8400-e29b-41d4-a716-446655440005', 0);

-- Insert poll options
INSERT INTO poll_option (id, poll_id, option_text, idx) VALUES
-- Programming language poll
('990e8400-e29b-41d4-a716-446655440001', '880e8400-e29b-41d4-a716-446655440001', 'Rust', 0),
('990e8400-e29b-41d4-a716-446655440002', '880e8400-e29b-41d4-a716-446655440001', 'Go', 1),
('990e8400-e29b-41d4-a716-446655440003', '880e8400-e29b-41d4-a716-446655440001', 'Python', 2),
-- Pizza poll
('990e8400-e29b-41d4-a716-446655440004', '880e8400-e29b-41d4-a716-446655440002', 'Pineapple', 0),
('990e8400-e29b-41d4-a716-446655440005', '880e8400-e29b-41d4-a716-446655440002', 'No Pineapple', 1),
-- AI poll
('990e8400-e29b-41d4-a716-446655440006', '880e8400-e29b-41d4-a716-446655440004', 'Yes, within 10 years', 0),
('990e8400-e29b-41d4-a716-446655440007', '880e8400-e29b-41d4-a716-446655440004', 'No, never', 1),
-- Fashion poll
('990e8400-e29b-41d4-a716-446655440008', '880e8400-e29b-41d4-a716-446655440005', 'Sustainable fashion', 0),
('990e8400-e29b-41d4-a716-446655440009', '880e8400-e29b-41d4-a716-446655440005', 'Vintage revival', 1),
('990e8400-e29b-41d4-a716-446655440010', '880e8400-e29b-41d4-a716-446655440005', 'Tech wear', 2),
('990e8400-e29b-41d4-a716-446655440011', '880e8400-e29b-41d4-a716-446655440005', 'Minimalism', 3),
-- TypeScript poll (private)
('990e8400-e29b-41d4-a716-446655440012', '880e8400-e29b-41d4-a716-446655440006', 'Yes, let''s use TypeScript', 0),
('990e8400-e29b-41d4-a716-446655440013', '880e8400-e29b-41d4-a716-446655440006', 'No, stick with JavaScript', 1);

-- Link polls to hashtags
INSERT INTO poll_hashtag (poll_id, tag) VALUES
('880e8400-e29b-41d4-a716-446655440001', 'programming'),
('880e8400-e29b-41d4-a716-446655440001', 'tech'),
('880e8400-e29b-41d4-a716-446655440001', 'career'),
('880e8400-e29b-41d4-a716-446655440001', 'learning'),
('880e8400-e29b-41d4-a716-446655440002', 'food'),
('880e8400-e29b-41d4-a716-446655440002', 'pizza'),
('880e8400-e29b-41d4-a716-446655440002', 'debate'),
('880e8400-e29b-41d4-a716-446655440003', 'travel'),
('880e8400-e29b-41d4-a716-446655440003', 'adventure'),
('880e8400-e29b-41d4-a716-446655440003', 'photography'),
('880e8400-e29b-41d4-a716-446655440004', 'ai'),
('880e8400-e29b-41d4-a716-446655440004', 'tech'),
('880e8400-e29b-41d4-a716-446655440004', 'programming'),
('880e8400-e29b-41d4-a716-446655440005', 'fashion'),
('880e8400-e29b-41d4-a716-446655440005', 'style'),
('880e8400-e29b-41d4-a716-446655440005', 'trends'),
('880e8400-e29b-41d4-a716-446655440006', 'javascript'),
('880e8400-e29b-41d4-a716-446655440006', 'typescript'),
('880e8400-e29b-41d4-a716-446655440006', 'webdev');

-- Insert some sample dynamic answers
INSERT INTO dynamic_answer (poll_id, user_id, raw_text, norm_text) VALUES
('880e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', 'Japan', 'japan'),
('880e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', 'Iceland', 'iceland'),
('880e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 'New Zealand', 'new zealand'),
('880e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440004', 'Japan', 'japan'),
('880e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440005', 'Italy', 'italy');

-- Refresh materialized view
REFRESH MATERIALIZED VIEW mv_dynamic_top;

-- Insert some sample vote sessions and votes
INSERT INTO vote_session (user_id, poll_id) VALUES
('550e8400-e29b-41d4-a716-446655440002', '880e8400-e29b-41d4-a716-446655440001'),
('550e8400-e29b-41d4-a716-446655440003', '880e8400-e29b-41d4-a716-446655440001'),
('550e8400-e29b-41d4-a716-446655440004', '880e8400-e29b-41d4-a716-446655440002'),
('550e8400-e29b-41d4-a716-446655440005', '880e8400-e29b-41d4-a716-446655440002'),
('550e8400-e29b-41d4-a716-446655440001', '880e8400-e29b-41d4-a716-446655440004');

-- Insert votes
INSERT INTO vote (vote_session_id, poll_option_id) VALUES
-- Programming language votes
((SELECT id FROM vote_session WHERE user_id = '550e8400-e29b-41d4-a716-446655440002' AND poll_id = '880e8400-e29b-41d4-a716-446655440001'), '990e8400-e29b-41d4-a716-446655440001'), -- Rust
((SELECT id FROM vote_session WHERE user_id = '550e8400-e29b-41d4-a716-446655440003' AND poll_id = '880e8400-e29b-41d4-a716-446655440001'), '990e8400-e29b-41d4-a716-446655440003'), -- Python
((SELECT id FROM vote_session WHERE user_id = '550e8400-e29b-41d4-a716-446655440004' AND poll_id = '880e8400-e29b-41d4-a716-446655440002'), '990e8400-e29b-41d4-a716-446655440004'), -- Pineapple
((SELECT id FROM vote_session WHERE user_id = '550e8400-e29b-41d4-a716-446655440005' AND poll_id = '880e8400-e29b-41d4-a716-446655440002'), '990e8400-e29b-41d4-a716-446655440005'), -- No Pineapple
((SELECT id FROM vote_session WHERE user_id = '550e8400-e29b-41d4-a716-446655440001' AND poll_id = '880e8400-e29b-41d4-a716-446655440004'), '990e8400-e29b-41d4-a716-446655440007'); -- No, never

-- Update counters for some stats
INSERT INTO counters (entity, id, k, v) VALUES
('poll', '880e8400-e29b-41d4-a716-446655440001', 'total_votes', 2),
('poll', '880e8400-e29b-41d4-a716-446655440002', 'total_votes', 2),
('poll', '880e8400-e29b-41d4-a716-446655440003', 'total_votes', 5),
('poll', '880e8400-e29b-41d4-a716-446655440004', 'total_votes', 1),
('user', '550e8400-e29b-41d4-a716-446655440001', 'polls_created', 2),
('user', '550e8400-e29b-41d4-a716-446655440002', 'polls_created', 1),
('user', '550e8400-e29b-41d4-a716-446655440003', 'polls_created', 1),
('user', '550e8400-e29b-41d4-a716-446655440004', 'polls_created', 1),
('user', '550e8400-e29b-41d4-a716-446655440005', 'polls_created', 1);
