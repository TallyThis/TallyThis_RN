import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, commonStyles } from '../../utils/styles';

export default function WorkspacesScreen() {
  const [activeTab, setActiveTab] = useState<'discover' | 'following'>('discover');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data
  const discoverWorkspaces = [
    {
      id: '1',
      name: 'Tech Enthusiasts',
      description: 'Discussing the latest in technology and programming',
      avatarUrl: null,
      memberCount: 1234,
      pollCount: 56,
      isFollowing: false,
      category: 'Technology',
    },
    {
      id: '2',
      name: 'Food Lovers',
      description: 'Share your favorite recipes and restaurant finds',
      avatarUrl: null,
      memberCount: 2345,
      pollCount: 89,
      isFollowing: false,
      category: 'Food',
    },
    {
      id: '3',
      name: 'Travel Community',
      description: 'Discover amazing places and share travel tips',
      avatarUrl: null,
      memberCount: 1876,
      pollCount: 34,
      isFollowing: false,
      category: 'Travel',
    },
    {
      id: '4',
      name: 'Fashion Forward',
      description: 'Latest trends and style discussions',
      avatarUrl: null,
      memberCount: 987,
      pollCount: 23,
      isFollowing: false,
      category: 'Fashion',
    },
  ];

  const followingWorkspaces = [
    {
      id: '5',
      name: 'My Dev Team',
      description: 'Internal workspace for our development team',
      avatarUrl: null,
      memberCount: 12,
      pollCount: 8,
      isFollowing: true,
      category: 'Work',
    },
  ];

  const handleFollow = (workspaceId: string) => {
    // TODO: Implement follow/unfollow logic
    console.log('Follow workspace:', workspaceId);
  };

  const renderWorkspaceCard = ({ item }: { item: any }) => (
    <View style={styles.workspaceCard}>
      <View style={styles.cardContent}>
        <View style={styles.workspaceAvatar}>
          <Text style={styles.avatarText}>
            {item.name.substring(0, 2).toUpperCase()}
          </Text>
        </View>
        
        <View style={styles.workspaceInfo}>
          <View style={styles.workspaceHeader}>
            <Text style={styles.workspaceName}>{item.name}</Text>
            <TouchableOpacity
              style={[
                styles.followButton,
                item.isFollowing ? styles.followButtonActive : styles.followButtonInactive
              ]}
              onPress={() => handleFollow(item.id)}
            >
              <Text style={[
                styles.followButtonText,
                item.isFollowing ? styles.followButtonTextActive : styles.followButtonTextInactive
              ]}>
                {item.isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.workspaceDescription}>{item.description}</Text>
          
          <View style={styles.workspaceStats}>
            <Text style={styles.statText}>
              {item.memberCount.toLocaleString()} members
            </Text>
            <Text style={styles.statText}>
              {item.pollCount} polls
            </Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{item.category}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  const renderCreateWorkspace = () => (
    <TouchableOpacity style={styles.createWorkspaceCard}>
      <Ionicons name="add-circle" size={48} color={colors.primary[500]} />
      <Text style={styles.createWorkspaceTitle}>Create Workspace</Text>
      <Text style={styles.createWorkspaceDescription}>
        Start your own community and invite others to join
      </Text>
    </TouchableOpacity>
  );

  const filteredWorkspaces = activeTab === 'discover' 
    ? discoverWorkspaces.filter(ws => 
        ws.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ws.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : followingWorkspaces;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Workspaces</Text>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={colors.gray[500]} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search workspaces..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.gray[400]}
          />
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'discover' && styles.tabActive
          ]}
          onPress={() => setActiveTab('discover')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'discover' && styles.tabTextActive
            ]}
          >
            Discover
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'following' && styles.tabActive
          ]}
          onPress={() => setActiveTab('following')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'following' && styles.tabTextActive
            ]}
          >
            Following
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        {activeTab === 'discover' && renderCreateWorkspace()}
        
        <FlatList
          data={filteredWorkspaces}
          renderItem={renderWorkspaceCard}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="search" size={64} color={colors.gray[300]} />
              <Text style={styles.emptyStateTitle}>No workspaces found</Text>
              <Text style={styles.emptyStateDescription}>
                Try adjusting your search terms
              </Text>
            </View>
          }
        />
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
    paddingHorizontal: 24,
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  createWorkspaceCard: {
    backgroundColor: colors.blue[50],
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.blue[300],
    borderRadius: 8,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
  },
  createWorkspaceTitle: {
    color: colors.primary[600],
    fontWeight: '600',
    fontSize: 18,
    marginTop: 8,
  },
  createWorkspaceDescription: {
    color: colors.primary[500],
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
  workspaceCard: {
    backgroundColor: colors.background.card,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    ...commonStyles.shadow,
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  workspaceAvatar: {
    width: 64,
    height: 64,
    backgroundColor: colors.gray[300],
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: colors.text.secondary,
    fontWeight: '600',
    fontSize: 18,
  },
  workspaceInfo: {
    flex: 1,
  },
  workspaceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  workspaceName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
  },
  followButtonActive: {
    backgroundColor: colors.gray[200],
  },
  followButtonInactive: {
    backgroundColor: colors.primary[600],
  },
  followButtonText: {
    fontWeight: '600',
    fontSize: 14,
  },
  followButtonTextActive: {
    color: colors.gray[700],
  },
  followButtonTextInactive: {
    color: colors.white,
  },
  workspaceDescription: {
    color: colors.text.secondary,
    marginBottom: 8,
    fontSize: 14,
  },
  workspaceStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 12,
    color: colors.text.muted,
    marginRight: 16,
  },
  categoryBadge: {
    backgroundColor: colors.gray[100],
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  categoryText: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyStateTitle: {
    color: colors.text.muted,
    fontSize: 18,
    marginTop: 16,
  },
  emptyStateDescription: {
    color: colors.gray[400],
    textAlign: 'center',
    marginTop: 4,
  },
});
