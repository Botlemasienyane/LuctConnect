import { useState } from 'react';
import { View, Text, Image, FlatList, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Navbar from '../components/Navbar';
import colors from '../theme/colors';
import PostCard from '../components/PostCard';
import { profileOwner, profilePosts } from '../data/feedData';

const profileGallery = [
  require('../assets/37c44833ee29d59f46789b24a3a82ef0.jpg'),
  require('../assets/a35d4d7c437f5766e75fac848f106312.jpg'),
];

export default function ProfileScreen({ navigation }) {
  const [showProfilePreview, setShowProfilePreview] = useState(false);

  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        data={profilePosts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard {...item} />}
        ListHeaderComponent={
          <View style={styles.content}>
            {showProfilePreview ? (
              <View style={styles.previewCard}>
                <View style={styles.previewHeader}>
                  <Text style={styles.noteTitle}>Profile Photo</Text>
                  <Pressable onPress={() => setShowProfilePreview(false)} style={styles.closeButton}>
                    <Text style={styles.closeButtonText}>Close</Text>
                  </Pressable>
                </View>
                <Image source={profileOwner.avatarUri} style={styles.previewImage} />
              </View>
            ) : null}

            <View style={styles.hero}>
              <Pressable onPress={() => setShowProfilePreview(true)}>
                <Image
                  source={profileOwner.avatarUri}
                  style={styles.avatar}
                />
              </Pressable>
              <Text style={styles.name}>{profileOwner.name}</Text>
              <Text style={styles.role}>{profileOwner.role}</Text>
              <Text style={styles.bio}>{profileOwner.bio}</Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{profilePosts.length}</Text>
                <Text style={styles.statLabel}>Posts</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>1.8k</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>312</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>
            </View>

            <View style={styles.noteCard}>
              <Text style={styles.noteTitle}>About</Text>
              <Text style={styles.noteText}>
                Software Engineering with Multimedia student sharing everyday school life, class moments, and work from the lab.
              </Text>
            </View>

            <View style={styles.galleryCard}>
              <Text style={styles.noteTitle}>Highlights</Text>
              {profileGallery.map((imageSource, index) => (
                <Image key={index} source={imageSource} style={styles.galleryImage} />
              ))}
            </View>

            <Text style={styles.sectionTitle}>Posts</Text>
          </View>
        }
        contentContainerStyle={styles.feedContent}
        showsVerticalScrollIndicator={false}
      />

      <Navbar activeTab={4} navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.platinum,
  },
  content: {
    padding: 16,
  },
  feedContent: {
    paddingBottom: 18,
  },
  previewCard: {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    borderRadius: 24,
    padding: 18,
    backgroundColor: colors.white,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  closeButton: {
    backgroundColor: colors.babyBlueEyes,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  closeButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.midnightBlue,
  },
  previewImage: {
    width: '100%',
    height: 320,
    borderRadius: 22,
    resizeMode: 'cover',
  },
  hero: {
    backgroundColor: colors.midnightBlue,
    borderRadius: 30,
    padding: 24,
    alignItems: 'center',
  },
  avatar: {
    width: 94,
    height: 94,
    borderRadius: 47,
    borderWidth: 3,
    borderColor: colors.white,
    marginBottom: 14,
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.white,
  },
  role: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '700',
    color: colors.lightBlueGrey,
  },
  bio: {
    marginTop: 12,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    color: colors.white,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  statCard: {
    width: '31%',
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    borderRadius: 22,
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.midnightBlue,
  },
  statLabel: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '700',
    color: colors.midnightBlue,
  },
  noteCard: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    borderRadius: 24,
    padding: 18,
    backgroundColor: colors.white,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.midnightBlue,
    marginBottom: 8,
  },
  noteText: {
    fontSize: 13,
    lineHeight: 20,
    color: colors.textMuted,
  },
  galleryCard: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    borderRadius: 24,
    padding: 18,
    backgroundColor: colors.white,
  },
  galleryImage: {
    width: '100%',
    height: 260,
    borderRadius: 20,
    resizeMode: 'cover',
    marginTop: 12,
  },
  sectionTitle: {
    marginTop: 18,
    marginBottom: 12,
    fontSize: 20,
    fontWeight: '800',
    color: colors.midnightBlue,
  },
});
