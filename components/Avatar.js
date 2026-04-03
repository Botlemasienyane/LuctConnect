import { View, Image, StyleSheet } from 'react-native';

export default function Avatar({ size = 40, uri, borderColor = '#ffffff', borderWidth = 2.5 }) {
  const imageSource =
    typeof uri === 'string'
      ? { uri }
      : uri || { uri: 'https://i.pravatar.cc/150?img=3' };

  return (
    <View
      style={[
        styles.wrapper,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor,
          borderWidth,
        },
      ]}
    >
      <Image
        source={imageSource}
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
    backgroundColor: '#ffffff',
  },
  image: {
    resizeMode: 'cover',
  },
});
