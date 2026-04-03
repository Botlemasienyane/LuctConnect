import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import colors from '../theme/colors';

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
  const [isLiked, setIsLiked] = useState(false);
  const [commentActive, setCommentActive] = useState(false);
  const [shareActive, setShareActive] = useState(false);

  const likeCount = likes + (isLiked ? 1 : 0);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Avatar size={46} uri={avatarUri} borderColor={colors.coolCerulean} />
        <View style={styles.headerText}>
          <Text style={styles.username}>{username}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.time}>{timeAgo}</Text>
            <Text style={styles.metaDot}>|</Text>
            <Text style={styles.location}>{location}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.moreButton} activeOpacity={0.85}>
          <Ionicons name="ellipsis-horizontal" size={18} color={colors.midnightBlue} />
        </TouchableOpacity>
      </View>

      {category ? <Text style={styles.category}>{category}</Text> : null}

      <Text style={styles.content}>{content}</Text>

      {imageUri ? <Image source={{ uri: imageUri }} style={styles.postImage} /> : null}

      <View style={styles.stats}>
        <View style={styles.reactionPill}>
          <Ionicons name="heart" size={12} color={colors.heartRed} />
          <Text style={styles.reactionText}>{likeCount} Likes</Text>
        </View>
        <Text style={styles.statsText}>{comments} comments</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionBtn, isLiked && styles.activeActionBtn]}
          onPress={() => setIsLiked((value) => !value)}
          activeOpacity={0.85}
        >
          <Ionicons
            name={isLiked ? 'heart' : 'heart-outline'}
            size={16}
            color={colors.heartRed}
          />
          <Text style={[styles.actionText, styles.likeText]}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, commentActive && styles.activeActionBtn]}
          onPress={() => setCommentActive((value) => !value)}
          activeOpacity={0.85}
        >
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={16}
            color={commentActive ? colors.midnightBlue : colors.coolCerulean}
          />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, shareActive && styles.activeActionBtn]}
          onPress={() => setShareActive((value) => !value)}
          activeOpacity={0.85}
        >
          <Ionicons
            name="paper-plane-outline"
            size={16}
            color={shareActive ? colors.midnightBlue : colors.coolCerulean}
          />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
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
    borderColor: colors.lightBlueGrey,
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
    color: colors.midnightBlue,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  time: {
    fontSize: 12,
    color: colors.textMuted,
  },
  metaDot: {
    marginHorizontal: 6,
    color: colors.coolCerulean,
    fontSize: 11,
  },
  location: {
    fontSize: 12,
    color: colors.textMuted,
  },
  moreButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.platinum,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  category: {
    alignSelf: 'flex-start',
    marginHorizontal: 14,
    marginBottom: 10,
    backgroundColor: colors.babyBlueEyes,
    color: colors.midnightBlue,
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  content: {
    paddingHorizontal: 14,
    fontSize: 14,
    color: colors.midnightBlue,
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
    color: colors.textMuted,
  },
  reactionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.platinum,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  reactionText: {
    color: colors.midnightBlue,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
  divider: {
    height: 1,
    backgroundColor: colors.platinum,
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
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
  },
  activeActionBtn: {
    backgroundColor: colors.platinum,
  },
  actionText: {
    fontSize: 13,
    color: colors.midnightBlue,
    fontWeight: '700',
    marginLeft: 6,
  },
  likeText: {
    color: colors.heartRed,
  },
});
