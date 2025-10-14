import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';
import { colors, commonStyles } from '../../utils/styles';

export default function ProfileScreen() {
  const { user, signOut } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'polls' | 'voted' | 'workspaces'>('polls');

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: signOut },
      ]
    );
  };

  const handleEditProfile = () => {
    // TODO: Navigate to edit profile screen
    Alert.alert('Edit Profile', 'Profile editing coming soon!');
  };

  const handleSettings = () => {
    // TODO: Navigate to settings screen
    Alert.alert('Settings', 'Settings screen coming soon!');
  };

  const renderStats = () => (
    <View style={styles.statsContainer}>
      <View style={styles.statItem}>
        <Text style={styles.statNumber}>12</Text>
        <Text style={styles.statLabel}>Polls Created</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statNumber}>156</Text>
        <Text style={styles.statLabel}>Votes Cast</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statNumber}>8</Text>
        <Text style={styles.statLabel}>Workspaces</Text>
      </View>
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'polls':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.tabContentTitle}>Your Polls</Text>
            <View style={styles.pollList}>
              {[1, 2, 3].map((i) => (
                <View key={i} style={styles.pollCard}>
                  <Text style={styles.pollTitle}>
                    Sample Poll {i}
                  </Text>
                  <Text style={styles.pollDescription}>
                    This is a sample poll description...
                  </Text>
                  <View style={styles.pollMeta}>
                    <Text style={styles.pollMetaText}>23 votes</Text>
                    <Text style={styles.pollMetaText}>2 hours ago</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        );
      case 'voted':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.tabContentTitle}>Polls You Voted On</Text>
            <View style={styles.pollList}>
              {[1, 2, 3, 4].map((i) => (
                <View key={i} style={styles.pollCard}>
                  <Text style={styles.pollTitle}>
                    Voted Poll {i}
                  </Text>
                  <Text style={styles.pollDescription}>
                    You voted on this poll recently...
                  </Text>
                  <View style={styles.pollMeta}>
                    <Text style={styles.pollMetaText}>156 votes</Text>
                    <Text style={styles.pollMetaText}>1 day ago</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        );
      case 'workspaces':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.tabContentTitle}>Your Workspaces</Text>
            <View style={styles.pollList}>
              {[
                { name: 'Tech Enthusiasts', members: 1234, polls: 56 },
                { name: 'Food Lovers', members: 2345, polls: 89 },
              ].map((workspace, i) => (
                <View key={i} style={styles.pollCard}>
                  <Text style={styles.pollTitle}>
                    {workspace.name}
                  </Text>
                  <View style={styles.pollMeta}>
                    <Text style={styles.pollMetaText}>
                      {workspace.members.toLocaleString()} members
                    </Text>
                    <Text style={styles.pollMetaText}>
                      {workspace.polls} polls
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>Profile</Text>
          <TouchableOpacity onPress={handleSettings}>
            <Ionicons name="settings-outline" size={24} color={colors.gray[500]} />
          </TouchableOpacity>
        </View>

        {/* Profile Info */}
        <View style={styles.profileInfo}>
          <View style={styles.avatarContainer}>
            {user?.avatarUrl ? (
              <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
            ) : (
              <Text style={styles.avatarText}>
                {user?.username?.substring(0, 2).toUpperCase() || 'U'}
              </Text>
            )}
          </View>
          
          <Text style={styles.username}>
            {user?.username || 'User'}
          </Text>
          
          {user?.isVerified && (
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" size={16} color={colors.primary[600]} />
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          )}
          
          {user?.bio && (
            <Text style={styles.bio}>{user.bio}</Text>
          )}

          <TouchableOpacity
            style={styles.editButton}
            onPress={handleEditProfile}
          >
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {renderStats()}
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'polls' && styles.tabActive
          ]}
          onPress={() => setActiveTab('polls')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'polls' && styles.tabTextActive
            ]}
          >
            My Polls
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'voted' && styles.tabActive
          ]}
          onPress={() => setActiveTab('voted')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'voted' && styles.tabTextActive
            ]}
          >
            Voted
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'workspaces' && styles.tabActive
          ]}
          onPress={() => setActiveTab('workspaces')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'workspaces' && styles.tabTextActive
            ]}
          >
            Workspaces
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={commonStyles.flex1}>
        {renderTabContent()}
      </ScrollView>

      {/* Sign Out Button */}
      <View style={styles.signOutContainer}>
        <TouchableOpacity
          style={styles.signOutButton}
          onPress={handleSignOut}
        >
          <Text style={styles.signOutButtonText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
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
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.primary,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  profileInfo: {
    alignItems: 'center',
  },
  avatarContainer: {
    width: 96,
    height: 96,
    backgroundColor: colors.gray[300],
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  avatarText: {
    color: colors.text.secondary,
    fontWeight: '600',
    fontSize: 24,
  },
  username: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 4,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  verifiedText: {
    color: colors.primary[600],
    fontWeight: '600',
    marginLeft: 4,
    fontSize: 14,
  },
  bio: {
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 16,
  },
  editButton: {
    backgroundColor: colors.primary[600],
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 9999,
  },
  editButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.primary,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  statLabel: {
    color: colors.text.secondary,
    fontSize: 14,
    marginTop: 4,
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
  tabContent: {
    padding: 16,
  },
  tabContentTitle: {
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  pollList: {
    gap: 16,
  },
  pollCard: {
    backgroundColor: colors.background.card,
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
  pollTitle: {
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 8,
    fontSize: 16,
  },
  pollDescription: {
    color: colors.text.secondary,
    marginBottom: 8,
    fontSize: 14,
  },
  pollMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pollMetaText: {
    color: colors.text.muted,
    fontSize: 12,
    marginRight: 16,
  },
  signOutContainer: {
    backgroundColor: colors.background.card,
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: colors.gray[200],
  },
  signOutButton: {
    backgroundColor: colors.red[50],
    borderWidth: 1,
    borderColor: colors.red[200],
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  signOutButtonText: {
    color: colors.red[600],
    fontWeight: '600',
    fontSize: 16,
  },
});
