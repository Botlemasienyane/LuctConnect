import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';

export default function StoryItem({ name, uri, isAdd, label }) {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.avatarWrapper}>
        <View style={[styles.ring, isAdd ? styles.addRing : styles.storyRing]}>
          <Avatar size={60} uri={uri} borderColor="#ffffff" borderWidth={2} />
        </View>
        {isAdd && (
          <View style={styles.addBadge}>
            <Ionicons name="add" size={14} color="#ffffff" />
          </View>
        )}
      </View>
      {label ? (
        <View style={styles.labelBadge}>
          <Text style={styles.labelText}>{label}</Text>
        </View>
      ) : null}
      <Text style={styles.name} numberOfLines={1}>{name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: 14,
    width: 82,
  },
  avatarWrapper: {
    position: 'relative',
  },
  ring: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  addRing: {
    backgroundColor: '#1459b8',
  },
  storyRing: {
    backgroundColor: '#1459b8',
  },
  addBadge: {
    position: 'absolute',
    bottom: 0,
    right: 1,
    backgroundColor: '#1459b8',
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  labelBadge: {
    marginTop: 8,
    backgroundColor: '#1459b8',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  name: {
    marginTop: 6,
    fontSize: 11,
    color: '#000000',
    textAlign: 'center',
    fontWeight: '600',
  },
  labelText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '700',
  },
});
