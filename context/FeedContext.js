import { createContext, useContext, useMemo, useState } from 'react';
import { posts as initialPosts, profileOwner } from '../data/feedData';

const FeedContext = createContext(null);

function buildPost(content) {
  return {
    id: `user-post-${Date.now()}`,
    username: profileOwner.name,
    avatarUri: profileOwner.avatarUri,
    timeAgo: 'Just now',
    location: 'LUCT Campus',
    category: 'Status Update',
    content: content.trim(),
    imageUri: null,
    likes: 0,
    comments: 0,
  };
}

export function FeedProvider({ children }) {
  const [posts, setPosts] = useState(initialPosts);

  const addPost = (content) => {
    const trimmed = content.trim();

    if (!trimmed) {
      return false;
    }

    setPosts((currentPosts) => [buildPost(trimmed), ...currentPosts]);
    return true;
  };

  const value = useMemo(
    () => ({
      posts,
      addPost,
    }),
    [posts]
  );

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export function useFeed() {
  const context = useContext(FeedContext);

  if (!context) {
    throw new Error('useFeed must be used inside FeedProvider');
  }

  return context;
}
