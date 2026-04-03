import { useState } from 'react';
import { Alert, View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import Navbar from '../components/Navbar';
import colors from '../theme/colors';
import { profileOwner } from '../data/feedData';
import { useFeed } from '../context/FeedContext';

const quickOptions = [
  { id: '1', icon: 'camera-outline', label: 'Real photo' },
  { id: '2', icon: 'images-outline', label: 'Gallery' },
  { id: '3', icon: 'location-outline', label: 'Location' },
  { id: '4', icon: 'pricetag-outline', label: 'Tag topic' },
];

export default function CreatePostScreen({ navigation }) {
  const [postText, setPostText] = useState('');
  const { addPost } = useFeed();

  const handlePost = () => {
    const created = addPost(postText);

    if (!created) {
      Alert.alert('Empty post', 'Write something before posting.');
      return;
    }

    setPostText('');
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>Add Post</Text>
          <Text style={styles.title}>Share something that feels real</Text>
          <Text style={styles.subtitle}>
            Post a quick thought, add a photo, and share what is happening around you.
          </Text>
        </View>

        <View style={styles.composer}>
          <View style={styles.authorRow}>
            <Avatar
              size={50}
              uri={profileOwner.avatarUri}
              borderColor={colors.coolCerulean}
            />
            <View style={styles.authorText}>
              <Text style={styles.authorName}>{profileOwner.name}</Text>
              <Text style={styles.authorMeta}>Posting to LUCT Connect</Text>
            </View>
          </View>

          <TextInput
            multiline
            value={postText}
            onChangeText={setPostText}
            placeholder="What's on your mind?"
            placeholderTextColor={colors.textMuted}
            style={styles.input}
            textAlignVertical="top"
          />

          <View style={styles.optionGrid}>
            {quickOptions.map((option) => (
              <TouchableOpacity key={option.id} style={styles.optionCard} activeOpacity={0.85}>
                <Ionicons name={option.icon} size={18} color={colors.midnightBlue} />
                <Text style={styles.optionLabel}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.postButton} activeOpacity={0.9} onPress={handlePost}>
            <Text style={styles.postButtonText}>Post update</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Navbar activeTab={2} navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.platinum,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  hero: {
    padding: 20,
    borderRadius: 28,
    backgroundColor: colors.babyBlueEyes,
    marginBottom: 16,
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
    marginTop: 8,
    color: colors.midnightBlue,
    fontSize: 13,
    lineHeight: 19,
  },
  composer: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    borderRadius: 24,
    padding: 16,
    flex: 1,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  authorText: {
    marginLeft: 12,
  },
  authorName: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.midnightBlue,
  },
  authorMeta: {
    marginTop: 3,
    fontSize: 12,
    color: colors.midnightBlue,
    fontWeight: '700',
  },
  input: {
    minHeight: 170,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    borderRadius: 20,
    padding: 16,
    fontSize: 14,
    lineHeight: 21,
    color: colors.midnightBlue,
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  optionCard: {
    width: '48%',
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 12,
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  optionLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '700',
    color: colors.midnightBlue,
  },
  postButton: {
    marginTop: 'auto',
    backgroundColor: colors.midnightBlue,
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: 'center',
  },
  postButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
