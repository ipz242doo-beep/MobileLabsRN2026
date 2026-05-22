import 'react-native-gesture-handler'; // Має бути першим!
import './global.css';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { GameProvider } from './src/context/GameContext';

export default function App() {
  return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <GameProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </GameProvider>
      </GestureHandlerRootView>
  );
}
