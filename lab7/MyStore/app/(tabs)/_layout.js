import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerStyle: { backgroundColor: '#15171C' },
                headerTintColor: '#F4F1E8',
                headerTitleStyle: { fontWeight: '900' },
                tabBarActiveTintColor: '#44D7B6',
                tabBarInactiveTintColor: '#8B94A5',
                tabBarStyle: {
                    backgroundColor: '#20242C',
                    borderTopColor: '#3A4050',
                    height: 64,
                    paddingTop: 6,
                    paddingBottom: 8,
                },
                tabBarLabelStyle: { fontSize: 12, fontWeight: '800' },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Каталог',
                    tabBarLabel: 'Товари',
                    tabBarIcon: ({ color, size }) => <Ionicons name="grid-outline" size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="cart"
                options={{
                    title: 'Кошик',
                    tabBarLabel: 'Кошик',
                    tabBarIcon: ({ color, size }) => <Ionicons name="bag-handle-outline" size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="history"
                options={{
                    title: 'Історія',
                    tabBarLabel: 'Історія',
                    tabBarIcon: ({ color, size }) => <Ionicons name="receipt-outline" size={size} color={color} />,
                }}
            />
        </Tabs>
    );
}
