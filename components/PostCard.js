import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';

export default function PostCard({
  username,
  timeAgo,
  content,
  imageUri,
  likes,
  comments,
  avatarUri,
  category,
  location,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Avatar size={46} uri={avatarUri} borderColor="#1459b8" />
        <View style={styles.headerText}>
          <Text style={styles.username}>{username}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.time}>{timeAgo}</Text>
            <Text style={styles.metaDot}>|</Text>
            <Text style={styles.location}>{location}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={18} color="#000000" />
        </TouchableOpacity>
      </View>

      {category ? <Text style={styles.category}>{category}</Text> : null}

      <Text style={styles.content}>{content}</Text>

      {imageUri ? <Image source={{ uri: imageUri }} style={styles.postImage} /> : null}

      <View style={styles.stats}>
        <View style={styles.reactionPill}>
          <Ionicons name="heart" size={12} color="#ffffff" />
          <Text style={styles.reactionText}>{likes} appreciations</Text>
        </View>
        <Text style={styles.statsText}>{comments} comments</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="heart-outline" size={16} color="#1459b8" />
          <Text style={styles.actionText}>Appreciate</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="chatbubble-ellipses-outline" size={16} color="#1459b8" />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="paper-plane-outline" size={16} color="#1459b8" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 14,
    borderRadius: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#1459b8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  headerText: {
    flex: 1,
    marginLeft: 11,
  },
  username: {
    fontWeight: '800',
    fontSize: 15,
    color: '#000000',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  time: {
    fontSize: 12,
    color: '#000000',
  },
  metaDot: {
    marginHorizontal: 6,
    color: '#1459b8',
    fontSize: 11,
  },
  location: {
    fontSize: 12,
    color: '#000000',
  },
  moreButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#1459b8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  category: {
    alignSelf: 'flex-start',
    marginHorizontal: 14,
    marginBottom: 10,
    backgroundColor: '#1459b8',
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  content: {
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#000000',
    lineHeight: 21,
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 230,
    resizeMode: 'cover',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  statsText: {
    fontSize: 13,
    color: '#000000',
  },
  reactionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1459b8',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  reactionText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#1459b8',
    marginHorizontal: 14,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    paddingHorizontal: 10,
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#1459b8',
  },
  actionText: {
    fontSize: 13,
    color: '#1459b8',
    fontWeight: '700',
    marginLeft: 6,
  },
});
