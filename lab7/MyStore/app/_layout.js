import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ActivityIndicator, View } from 'react-native';

import { store, persistor } from '../store/index';

function LoadingScreen() {
  return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#15171C' }}>
        <ActivityIndicator size="large" color="#44D7B6" />
      </View>
  );
}

export default function Layout() {
  return (
      <Provider store={store}>
        <PersistGate loading={<LoadingScreen />} persistor={persistor}>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Деталі' }} />
            <Stack.Screen name="+not-found" options={{ title: 'Не знайдено' }} />
          </Stack>
        </PersistGate>
      </Provider>
  );
}
