import { useState } from 'react';
import { Alert, View, Text, FlatList, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import PostCard from '../components/PostCard';
import StoryItem from '../components/StoryItem';
import Navbar from '../components/Navbar';
import { profileOwner, stories } from '../data/feedData';
import { useFeed } from '../context/FeedContext';
import colors from '../theme/colors';

function StoriesSection() {
  return (
    <View style={styles.storySection}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Stories</Text>
        <View style={styles.scrollHint}>
          <Text style={styles.scrollHintText}>More</Text>
          <Ionicons name="arrow-forward" size={14} color={colors.midnightBlue} />
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.storiesScroll}
      >
        {stories.map((story) => (
          <StoryItem
            key={story.id}
            name={story.name}
            uri={story.uri}
            isAdd={story.isAdd}
            label={story.label}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function CreatePostSection({ navigation }) {
  const [postText, setPostText] = useState('');
  const { addPost } = useFeed();

  const handlePost = () => {
    const created = addPost(postText);

    if (!created) {
      Alert.alert('Empty post', 'Write something before posting.');
      return;
    }

    setPostText('');
  };

  return (
    <View style={styles.createPost}>
      <View style={styles.createTopRow}>
        <Avatar
          size={48}
          uri={profileOwner.avatarUri}
          borderColor={colors.coolCerulean}
        />
        <TextInput
          value={postText}
          onChangeText={setPostText}
          placeholder="What's on your mind?"
          placeholderTextColor={colors.textMuted}
          style={styles.createInput}
          multiline
        />
      </View>

      <View style={styles.createActions}>
        <TouchableOpacity
          style={styles.createAction}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('CreatePost')}
        >
          <Ionicons name="images-outline" size={16} color={colors.midnightBlue} />
          <Text style={styles.createActionText}>Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.createAction}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('CreatePost')}
        >
          <Ionicons name="videocam-outline" size={16} color={colors.midnightBlue} />
          <Text style={styles.createActionText}>Video</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.postNowAction} activeOpacity={0.85} onPress={handlePost}>
          <Ionicons name="send" size={16} color={colors.white} />
          <Text style={styles.postNowText}>Post</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function HomeScreen({ navigation }) {
  const { posts } = useFeed();

  const renderHeader = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.heroTextBlock}>
          <Text style={styles.heroEyebrow}>Campus Community Feed</Text>
          <Text style={styles.heroTitle}>LUCT Connect</Text>
          <Text style={styles.heroSubtitle}>
            Catch up on stories, moments, and fresh updates from around campus.
          </Text>
        </View>

        <View style={styles.heroActions}>
          <TouchableOpacity
            style={styles.heroIconButton}
            onPress={() => navigation.navigate('Explore')}
            activeOpacity={0.85}
          >
            <Ionicons name="search" size={18} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.heroIconButton}
            onPress={() => navigation.navigate('Alerts')}
            activeOpacity={0.85}
          >
            <Ionicons name="chatbubble-ellipses-outline" size={18} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <StoriesSection />
      <CreatePostSection navigation={navigation} />

      <View style={styles.feedLabelRow}>
        <Text style={styles.feedLabel}>Latest updates</Text>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard {...item} />}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedContent}
      />
      <Navbar activeTab={0} navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.platinum,
  },
  feedContent: {
    paddingBottom: 18,
  },
  hero: {
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 18,
    padding: 20,
    borderRadius: 28,
    backgroundColor: colors.coolCerulean,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 6,
    borderWidth: 1,
    borderColor: colors.babyBlueEyes,
  },
  heroTextBlock: {
    paddingRight: 80,
  },
  heroEyebrow: {
    color: colors.midnightBlue,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.midnightBlue,
  },
  heroSubtitle: {
    color: colors.midnightBlue,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  heroActions: {
    position: 'absolute',
    top: 20,
    right: 18,
    flexDirection: 'row',
  },
  heroIconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.midnightBlue,
  },
  storySection: {
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 16,
    borderRadius: 24,
    backgroundColor: colors.white,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.midnightBlue,
  },
  scrollHint: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
  },
  scrollHintText: {
    color: colors.midnightBlue,
    fontSize: 12,
    fontWeight: '700',
    marginRight: 4,
  },
  storiesScroll: {
    paddingLeft: 16,
    paddingRight: 28,
  },
  createPost: {
    marginHorizontal: 16,
    marginBottom: 18,
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
  },
  createTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  createInput: {
    flex: 1,
    marginLeft: 12,
    backgroundColor: colors.white,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    minHeight: 78,
    color: colors.midnightBlue,
    fontSize: 14,
    lineHeight: 20,
  },
  createActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  createAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
  },
  postNowAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: colors.midnightBlue,
    borderWidth: 1,
    borderColor: colors.midnightBlue,
  },
  createActionText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '700',
    color: colors.midnightBlue,
  },
  postNowText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '700',
    color: colors.white,
  },
  feedLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginBottom: 12,
  },
  feedLabel: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.midnightBlue,
  },
});
