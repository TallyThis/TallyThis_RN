import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Dimensions,
  Alert,
  StyleSheet,
} from 'react-native';
import { useFeedStore } from '../../store/feedStore';
import { PollDto } from '../../types';
import { pollService } from '../../services/polls';
import { colors, commonStyles } from '../../utils/styles';

const { height: screenHeight } = Dimensions.get('window');


function PollCard({ poll }: { poll: PollDto }) {
  const { updatePollVote } = useFeedStore();

  const handleVote = async (optionId: string) => {
    if (poll.userHasVoted) return;

    try {
      // Optimistically update the UI
      updatePollVote(poll.id, [optionId]);
      
      // Submit the vote to the server
      await pollService.voteOnPoll(poll.id, [optionId]);
      
      console.log('Voted for option:', optionId);
    } catch (error) {
      console.error('Error voting:', error);
      Alert.alert('Error', 'Failed to submit vote. Please try again.');
    }
  };

  return (
    <View style={[styles.pollCard, { height: screenHeight }]}>
      {/* Media */}
      <View style={styles.mediaContainer}>
        <View 
          style={[
            styles.mediaPlaceholder,
            { backgroundColor: poll.media[0]?.kind === 'image' ? colors.secondary[500] : colors.primary[500] }
          ]}
        >
          <Text style={styles.mediaPlaceholderText}>
            {poll.media[0]?.kind === 'image' ? 'Image Placeholder' : 'Video Placeholder'}
          </Text>
        </View>

        {/* Overlay content */}
        <View style={styles.overlay}>
          <View style={styles.userInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {poll.creator.username.substring(0, 2).toUpperCase()}
              </Text>
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.username}>
                {poll.creator.username}
                {poll.creator.isVerified && (
                  <Text style={styles.verifiedBadge}>✓</Text>
                )}
              </Text>
              <Text style={styles.hashtags}>
                {poll.hashtags.map(tag => `#${tag}`).join(' ')}
              </Text>
            </View>
          </View>

          <Text style={styles.pollTitle}>
            {poll.title}
          </Text>

          {poll.description && (
            <Text style={styles.pollDescription}>
              {poll.description}
            </Text>
          )}

          {/* Poll options */}
          <View style={styles.optionsContainer}>
            {poll.options && poll.options.length > 0 ? (
              poll.options.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionButton,
                    poll.userHasVoted && styles.optionButtonVoted
                  ]}
                  onPress={() => handleVote(option.id)}
                  disabled={poll.userHasVoted}
                >
                  <View style={styles.optionContent}>
                    <Text style={styles.optionText}>
                      {option.optionText}
                    </Text>
                    {poll.userHasVoted && (
                      <View style={styles.voteResults}>
                        <Text style={styles.votePercentage}>
                          {option.pct}%
                        </Text>
                        <View style={styles.progressBarContainer}>
                          <View 
                            style={[
                              styles.progressBar,
                              { width: `${option.pct}%` }
                            ]}
                          />
                        </View>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <Text style={styles.noOptionsText}>No options available</Text>
            )}
          </View>

          {poll.userHasVoted && (
            <Text style={styles.totalVotes}>
              {poll.totalVotes} votes total
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}

export default function FeedScreen() {
  const { polls, isLoading, refreshing, loadPolls, refreshPolls, loadMorePolls } = useFeedStore();

  console.log('FeedScreen render - isLoading:', isLoading, 'polls count:', polls.length);

  useEffect(() => {
    // Load initial data only if we don't have polls yet
    if (polls.length === 0 && !isLoading) {
      console.log('FeedScreen mounting - loading polls...');
      loadPolls().catch(error => {
        console.error('Error loading polls in FeedScreen:', error);
      });
    }
  }, []);

  const handleRefresh = async () => {
    await refreshPolls();
  };

  const loadMore = async () => {
    await loadMorePolls();
  };

  if (isLoading && polls.length === 0) {
    console.log('FeedScreen: Showing loading spinner');
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary[500]} />
        <Text style={styles.loadingText}>Loading feed...</Text>
      </View>
    );
  }

  if (!isLoading && polls.length === 0) {
    console.log('FeedScreen: No polls to display');
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>No polls yet. Pull down to refresh!</Text>
      </View>
    );
  }

  console.log('FeedScreen: Rendering', polls.length, 'polls');

  return (
    <View style={styles.container}>
      <FlatList
        data={polls}
        renderItem={({ item }) => <PollCard poll={item} />}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={screenHeight}
        snapToAlignment="start"
        decelerationRate="fast"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.white}
            titleColor={colors.white}
          />
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.1}
        ListFooterComponent={
          isLoading ? (
            <View style={styles.footerLoading}>
              <ActivityIndicator size="large" color={colors.primary[500]} />
            </View>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.main,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background.main,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: colors.text.primary,
    marginTop: 16,
    fontSize: 16,
  },
  footerLoading: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  pollCard: {
    backgroundColor: colors.background.main,
  },
  mediaContainer: {
    flex: 1,
    position: 'relative',
  },
  mediaPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaPlaceholderText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.gray[300],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: colors.gray[600],
    fontWeight: '600',
    fontSize: 16,
  },
  userDetails: {
    flex: 1,
  },
  username: {
    color: colors.text.primary,
    fontWeight: '600',
    fontSize: 18,
  },
  verifiedBadge: {
    color: colors.primary[400],
    marginLeft: 4,
  },
  hashtags: {
    color: colors.gray[300],
    fontSize: 14,
  },
  pollTitle: {
    color: colors.text.primary,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  pollDescription: {
    color: colors.gray[200],
    marginBottom: 16,
    fontSize: 16,
  },
  optionsContainer: {
    gap: 8,
  },
  optionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  optionButtonVoted: {
    opacity: 0.8,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionText: {
    color: colors.text.primary,
    fontWeight: '600',
    flex: 1,
    fontSize: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  voteResults: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  votePercentage: {
    color: colors.text.primary,
    fontSize: 14,
    marginRight: 8,
  },
  progressBarContainer: {
    width: 64,
    height: 8,
    backgroundColor: colors.gray[600],
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.primary[500],
  },
  totalVotes: {
    color: colors.gray[300],
    fontSize: 14,
    marginTop: 8,
  },
  noOptionsText: {
    color: colors.gray[400],
    fontSize: 14,
    textAlign: 'center',
    padding: 16,
  },
});
