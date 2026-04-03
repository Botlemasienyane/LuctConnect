import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

const tabs = [
  { icon: 'home', label: 'Home', route: 'Home' },
  { icon: 'search', label: 'Search', route: 'Explore' },
  { icon: 'add-circle', label: 'Add Post', route: 'CreatePost' },
  { icon: 'notifications', label: 'Notifications', route: 'Alerts' },
  { icon: 'person', label: 'Profile', route: 'Profile' },
];

export default function Navbar({ activeTab = 0, navigation }) {
  return (
    <View style={styles.shell}>
      <View style={styles.container}>
        {tabs.map((tab, index) => {
          const isActive = index === activeTab;

          return (
            <TouchableOpacity
              key={tab.label}
              style={styles.tab}
              onPress={() => navigation?.navigate(tab.route)}
              activeOpacity={0.85}
            >
              <View style={[styles.iconWrap, isActive && styles.activeIconWrap]}>
                <Ionicons
                  name={tab.icon}
                  size={18}
                  color={isActive ? colors.white : colors.midnightBlue}
                />
              </View>
              <Text style={[styles.label, isActive && styles.activeLabel]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    backgroundColor: colors.platinum,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 14,
  },
  container: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 26,
    paddingVertical: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.coolCerulean,
    marginBottom: 4,
  },
  activeIconWrap: {
    backgroundColor: colors.midnightBlue,
  },
  label: {
    fontSize: 10,
    color: colors.midnightBlue,
    fontWeight: '600',
  },
  activeLabel: {
    color: colors.midnightBlue,
  },
});
