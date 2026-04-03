import 'react-native-gesture-handler'; // Must be first import
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './navigation/AppNavigator';
import { FeedProvider } from './context/FeedContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <FeedProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </FeedProvider>
    </SafeAreaProvider>
  );
}
