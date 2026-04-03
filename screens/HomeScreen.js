import { View, Text, FlatList, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import PostCard from '../components/PostCard';
import StoryItem from '../components/StoryItem';
import Navbar from '../components/Navbar';

const stories = [
  { id: '1', name: 'Your Story', uri: 'https://images.pexels.com/photos/31315433/pexels-photo-31315433.jpeg', isAdd: true, label: 'Add' },
  { id: '2', name: 'Lerato', uri: 'https://images.pexels.com/photos/943596/pexels-photo-943596.jpeg', label: 'Campus' },
  { id: '3', name: 'Thabo', uri: 'https://images.pexels.com/photos/3747279/pexels-photo-3747279.jpeg', label: 'Design' },
  { id: '4', name: 'Palesa', uri: 'https://images.pexels.com/photos/7383647/pexels-photo-7383647.jpeg', label: 'Studio' },
  { id: '5', name: 'Mpho', uri: 'https://images.pexels.com/photos/12092995/pexels-photo-12092995.jpeg', label: 'Event' },
  { id: '6', name: 'Kea', uri: 'https://images.pexels.com/photos/7092334/pexels-photo-7092334.jpeg', label: 'Class' },
  { id: '7', name: 'Retha', uri: 'https://images.pexels.com/photos/6932880/pexels-photo-6932880.jpeg', label: 'Art' },
  { id: '8', name: 'Neo', uri: 'https://images.pexels.com/photos/14699415/pexels-photo-14699415.jpeg', label: 'Media' },
  { id: '9', name: 'Lineo', uri: 'https://images.pexels.com/photos/15360542/pexels-photo-15360542.jpeg', label: 'News' },
  { id: '10', name: 'Teboho', uri: 'https://images.pexels.com/photos/35743103/pexels-photo-35743103.jpeg', label: 'Live' },
  { id: '11', name: 'Nthabi', uri: 'https://images.pexels.com/photos/3612885/pexels-photo-3612885.jpeg', label: 'Mood' },
];

const posts = [
  {
    id: '1',
    username: 'Grace Mapota',
    avatarUri: 'https://images.pexels.com/photos/32342296/pexels-photo-32342296.jpeg',
    timeAgo: '32 min ago',
    location: 'Maseru Campus',
    category: 'post',
    content:
      'Our visual communication class turned the hallway into a mini exhibition today. Clean layouts, warm colours, and student work everywhere made the whole building feel alive.',
    imageUri: 'https://images.pexels.com/photos/15559038/pexels-photo-15559038.jpeg',
    likes: 124,
    comments: 18,
  },
  {
    id: '2',
    username: 'Thabo Mokone',
    avatarUri: 'https://images.pexels.com/photos/12611637/pexels-photo-12611637.jpeg',
    timeAgo: '1 hr ago',
    location: 'Innovation Lab',
    category: 'Assignment Update',
    content:
      'Finished polishing my React Native interface. Keeping it simple but making the cards cleaner and easier to use was the best part of the redesign.',
    imageUri: null,
    likes: 86,
    comments: 14,
  },
  {
    id: '3',
    username: 'Palesa joalane',
    avatarUri: 'https://images.pexels.com/photos/11919823/pexels-photo-11919823.jpeg',
    timeAgo: '3 hrs ago',
    location: 'Creative Hub',
    category: 'Campus Life',
    content:
      'The student market corner looked amazing this afternoon. Music, posters, coffee, and lots of people stopping to support small creative brands.',
    imageUri: 'https://images.pexels.com/photos/29027877/pexels-photo-29027877.jpeg',
    likes: 201,
    comments: 33,
  },
  {
    id: '4',
    username: 'Neo Phafoli',
    avatarUri: 'https://images.pexels.com/photos/35222096/pexels-photo-35222096.jpeg',
    timeAgo: '5 hrs ago',
    location: 'Library Steps',
    category: 'Quick Note',
    content:
      'Friendly reminder for everyone doing interface assignments: strong spacing, readable text, and reusable components can make a simple design look much more professional.',
    imageUri: null,
    likes: 73,
    comments: 11,
  },
  {
    id: '5',
    username: 'Mpho Rantso',
    avatarUri: 'https://images.pexels.com/photos/4876677/pexels-photo-4876677.jpeg',
    timeAgo: 'Yesterday',
    location: 'Hall 3',
    content:
      'Captured a few moments from the campus showcase setup...',
    imageUri: 'data:image/jpeg;base64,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',
    likes: 167,
    comments: 27,
  },
];

function StoriesSection() {
  return (
    <View style={styles.storySection}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Stories</Text>
          
        </View>
        <View style={styles.scrollHint}>
          <Text style={styles.scrollHintText}>More</Text>
          <Ionicons name="arrow-forward" size={14} color="#1459b8" />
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

function CreatePostSection() {
  return (
    <View style={styles.createPost}>
      <View style={styles.createTopRow}>
        <Avatar size={48} uri="https://i.pravatar.cc/150?img=32" borderColor="#1459b8" />
        <TouchableOpacity style={styles.createInput}>
          <Text style={styles.createPlaceholder}>What's happening around campus?</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.createActions}>
        <TouchableOpacity style={styles.createAction}>
          <Ionicons name="images-outline" size={16} color="#1459b8" />
          <Text style={styles.createActionText}>Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.createAction}>
          <Ionicons name="videocam-outline" size={16} color="#1459b8" />
          <Text style={styles.createActionText}>Video</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.createAction}>
          <Ionicons name="sparkles-outline" size={16} color="#1459b8" />
          <Text style={styles.createActionText}>Feeling</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const renderHeader = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.heroTextBlock}>
          <Text style={styles.heroEyebrow}>Campus Community Feed</Text>
          <Text style={styles.heroTitle}>LUCT Connect</Text>

        </View>

        <View style={styles.heroActions}>
          <TouchableOpacity style={styles.heroIconButton}>
            <Ionicons name="search" size={18} color="#ffffff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.heroIconButton}>
            <Ionicons name="chatbubble-ellipses-outline" size={18} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>

      <StoriesSection />
      <CreatePostSection />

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
        renderItem={({ item }) => (
          <PostCard
            username={item.username}
            avatarUri={item.avatarUri}
            timeAgo={item.timeAgo}
            location={item.location}
            category={item.category}
            content={item.content}
            imageUri={item.imageUri}
            likes={item.likes}
            comments={item.comments}
          />
        )}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedContent}
      />
      <Navbar activeTab={0} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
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
    backgroundColor: '#1459b8',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#1459b8',
  },
  heroTextBlock: {
    paddingRight: 80,
  },
  heroEyebrow: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
  },
  heroSubtitle: {
    color: '#ffffff',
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
    backgroundColor: '#000000',
  },
  storySection: {
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 16,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#1459b8',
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
    color: '#000000',
  },
  scrollHint: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1459b8',
  },
  scrollHintText: {
    color: '#1459b8',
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
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#1459b8',
  },
  createTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  createInput: {
    flex: 1,
    marginLeft: 12,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: '#1459b8',
  },
  createPlaceholder: {
    color: '#000000',
    fontSize: 14,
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
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#1459b8',
  },
  createActionText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '700',
    color: '#1459b8',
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
    color: '#000000',
  },
});
