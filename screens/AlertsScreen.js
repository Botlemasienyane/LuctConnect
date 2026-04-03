import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Navbar from '../components/Navbar';
import { notifications } from '../data/feedData';
import colors from '../theme/colors';

export default function AlertsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.iconWrap}>
              <Ionicons name={item.icon} size={18} color={colors.midnightBlue} />
            </View>
            <View style={styles.textWrap}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDetail}>{item.detail}</Text>
            </View>
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.hero}>
            <Text style={styles.eyebrow}>Notifications</Text>
            <Text style={styles.title}>Keep track of activity</Text>
            <Text style={styles.subtitle}>
              See the latest reactions, reminders, and updates from your community.
            </Text>
          </View>
        }
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />
      <Navbar activeTab={3} navigation={navigation} />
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
    paddingBottom: 18,
  },
  hero: {
    padding: 20,
    borderRadius: 28,
    backgroundColor: colors.coolCerulean,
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
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.lightBlueGrey,
    borderRadius: 22,
    padding: 16,
    marginBottom: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.babyBlueEyes,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textWrap: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.midnightBlue,
    lineHeight: 21,
  },
  cardDetail: {
    marginTop: 5,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textMuted,
  },
});
