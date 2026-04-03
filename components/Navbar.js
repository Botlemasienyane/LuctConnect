import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const tabs = [
  { icon: 'home', label: 'Home' },
  { icon: 'search', label: 'Search' },
  { icon: 'add-circle', label: 'Add Post' },
  { icon: 'notifications', label: 'Alerts' },
  { icon: 'person', label: 'Profile' },
];

export default function Navbar({ activeTab = 0 }) {
  return (
    <View style={styles.shell}>
      <View style={styles.container}>
        {tabs.map((tab, index) => {
          const isActive = index === activeTab;

          return (
            <TouchableOpacity key={tab.label} style={styles.tab}>
              <View style={[styles.iconWrap, isActive && styles.activeIconWrap]}>
                <Ionicons
                  name={tab.icon}
                  size={18}
                  color={isActive ? '#ffffff' : '#000000'}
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
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 14,
  },
  container: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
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
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#1459b8',
    marginBottom: 4,
  },
  activeIconWrap: {
    backgroundColor: '#1459b8',
  },
  label: {
    fontSize: 10,
    color: '#000000',
    fontWeight: '600',
  },
  activeLabel: {
    color: '#1459b8',
  },
});
