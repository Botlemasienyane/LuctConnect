import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import { posts } from '../data/feedData';
import colors from '../theme/colors';

const featuredTopics = [
  { id: '1', title: 'Campus design', count: '18 posts' },
  { id: '2', title: 'Student showcases', count: '9 posts' },
  { id: '3', title: 'Creative market', count: '12 posts' },
];

export default function ExploreScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard {...item} />}
        ListHeaderComponent={
          <>
            <View style={styles.hero}>
              <Text style={styles.eyebrow}>Search</Text>
              <Text style={styles.title}>Discover campus activity</Text>
              <Text style={styles.subtitle}>
                Explore popular conversations, creative work, and student highlights.
              </Text>
            </View>

            <View style={styles.topicRow}>
              {featuredTopics.map((topic) => (
                <View key={topic.id} style={styles.topicCard}>
                  <Text style={styles.topicTitle}>{topic.title}</Text>
                  <Text style={styles.topicCount}>{topic.count}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionLabel}>Trending posts</Text>
          </>
        }
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />
      <Navbar activeTab={1} navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.platinum,
  },
  content: {
    paddingBottom: 18,
  },
  hero: {
    margin: 16,
    marginBottom: 12,
    padding: 20,
    borderRadius: 28,
    backgroundColor: colors.babyBlueEyes,
  },
  eyebrow: {
    color: colors.midnightBlue,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  title: {
    color: colors.midnightBlue,
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 32,
  },
  subtitle: {
    color: colors.midnightBlue,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  topicRow: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  topicCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    borderRadius: 20,
    padding: 16,
    marginBottom: 10,
  },
  topicTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.midnightBlue,
    textTransform: 'capitalize',
  },
  topicCount: {
    marginTop: 4,
    color: colors.midnightBlue,
    fontWeight: '700',
    fontSize: 12,
  },
  sectionLabel: {
    paddingHorizontal: 18,
    marginBottom: 12,
    fontSize: 18,
    fontWeight: '800',
    color: colors.midnightBlue,
  },
});
