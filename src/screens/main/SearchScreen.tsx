import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, commonStyles } from '../../utils/styles';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'trending' | 'hashtags' | 'users'>('trending');

  const trendingHashtags = [
    { tag: 'programming', count: 1234 },
    { tag: 'food', count: 987 },
    { tag: 'travel', count: 765 },
    { tag: 'fashion', count: 654 },
    { tag: 'tech', count: 543 },
    { tag: 'music', count: 432 },
  ];

  const renderTrendingHashtags = () => (
    <View style={styles.contentContainer}>
      <Text style={styles.sectionTitle}>Trending</Text>
      <View style={styles.trendingList}>
        {trendingHashtags.map((hashtag, index) => (
          <TouchableOpacity
            key={hashtag.tag}
            style={styles.trendingItem}
          >
            <View style={styles.trendingItemLeft}>
              <Text style={styles.trendingNumber}>
                #{index + 1}
              </Text>
              <Text style={styles.trendingTag}>
                #{hashtag.tag}
              </Text>
            </View>
            <Text style={styles.trendingCount}>
              {hashtag.count.toLocaleString()} polls
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderHashtags = () => (
    <View style={styles.contentContainer}>
      <Text style={styles.sectionTitle}>All Hashtags</Text>
      <View style={styles.hashtagGrid}>
        {trendingHashtags.map((hashtag) => (
          <TouchableOpacity
            key={hashtag.tag}
            style={styles.hashtagChip}
          >
            <Text style={styles.hashtagText}>
              #{hashtag.tag}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderUsers = () => (
    <View style={styles.contentContainer}>
      <Text style={styles.sectionTitle}>Popular Users</Text>
      <View style={styles.usersList}>
        {[1, 2, 3, 4, 5].map((i) => (
          <TouchableOpacity
            key={i}
            style={styles.userItem}
          >
            <View style={styles.userAvatar}>
              <Text style={styles.userAvatarText}>U{i}</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>User {i}</Text>
              <Text style={styles.userHandle}>@{`user${i}`}</Text>
            </View>
            <TouchableOpacity style={styles.followButton}>
              <Text style={styles.followButtonText}>Follow</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={colors.text.muted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search polls, hashtags, users..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.text.light}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={colors.text.muted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'trending' && styles.tabActive
          ]}
          onPress={() => setActiveTab('trending')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'trending' && styles.tabTextActive
            ]}
          >
            Trending
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'hashtags' && styles.tabActive
          ]}
          onPress={() => setActiveTab('hashtags')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'hashtags' && styles.tabTextActive
            ]}
          >
            Hashtags
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'users' && styles.tabActive
          ]}
          onPress={() => setActiveTab('users')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'users' && styles.tabTextActive
            ]}
          >
            Users
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={commonStyles.flex1}>
        {activeTab === 'trending' && renderTrendingHashtags()}
        {activeTab === 'hashtags' && renderHashtags()}
        {activeTab === 'users' && renderUsers()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.main,
  },
  header: {
    backgroundColor: colors.background.card,
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.primary,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.highlight,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    color: colors.text.primary,
    fontSize: 16,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.background.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.primary,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary[600],
  },
  tabText: {
    fontWeight: '600',
    color: colors.text.secondary,
    fontSize: 16,
  },
  tabTextActive: {
    color: colors.primary[600],
  },
  contentContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 16,
  },
  trendingList: {
    gap: 12,
  },
  trendingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: colors.background.highlight,
    borderRadius: 8,
  },
  trendingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendingNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text.light,
    marginRight: 12,
  },
  trendingTag: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text.primary,
  },
  trendingCount: {
    color: colors.text.muted,
    fontSize: 14,
  },
  hashtagGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  hashtagChip: {
    backgroundColor: colors.blue[100],
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    marginRight: 8,
    marginBottom: 8,
  },
  hashtagText: {
    color: colors.blue[800],
    fontWeight: '500',
    fontSize: 16,
  },
  usersList: {
    gap: 12,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.background.highlight,
    borderRadius: 8,
  },
  userAvatar: {
    width: 48,
    height: 48,
    backgroundColor: colors.border.primary,
    borderRadius: 24,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatarText: {
    color: colors.text.secondary,
    fontWeight: '600',
    fontSize: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontWeight: '600',
    color: colors.text.primary,
    fontSize: 16,
  },
  userHandle: {
    color: colors.text.muted,
    fontSize: 14,
  },
  followButton: {
    backgroundColor: colors.primary[600],
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
  },
  followButtonText: {
    color: colors.white,
    fontWeight: '500',
    fontSize: 14,
  },
});
