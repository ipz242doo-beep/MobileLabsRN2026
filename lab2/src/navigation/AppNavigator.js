import React from 'react';
import ContactsScreen from '../screens/ContactsScreen';
import CustomDrawer from '../components/CustomDrawer';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import MainScreen from '../screens/MainScreen';
import { Image, StyleSheet, Text, View } from 'react-native';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// Стек для новин (щоб можна було перейти в деталі)
function NewsStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: styles.stackHeader,
                headerTintColor: '#ffffff',
                headerTitleStyle: styles.stackHeaderTitle,
            }}
        >
            <Stack.Screen name="Main" component={MainScreen} options={{ title: 'Новини' }} />
            <Stack.Screen
                name="Details"
                component={({ route }) => (
                    <View style={styles.detailsScreen}>
                        <Image source={{ uri: route.params.item.image }} style={styles.detailsImage} />
                        <View style={styles.detailsContent}>
                            <Text style={styles.detailsLabel}>Матеріал</Text>
                            <Text style={styles.detailsTitle}>{route.params.item.title}</Text>
                            <Text style={styles.detailsDescription}>{route.params.item.description}</Text>
                        </View>
                    </View>
                )}
                options={({ route }) => ({ title: route.params.item.title })}
            />
        </Stack.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawer {...props} />}
            screenOptions={{
                headerStyle: styles.drawerHeader,
                headerTintColor: '#15161d',
                headerTitleStyle: styles.drawerHeaderTitle,
                drawerStyle: styles.drawer,
                drawerActiveTintColor: '#15161d',
                drawerInactiveTintColor: '#d9dde8',
                drawerActiveBackgroundColor: '#ffb84d',
                drawerInactiveBackgroundColor: 'transparent',
                drawerLabelStyle: styles.drawerLabel,
            }}
        >
            <Drawer.Screen name="NewsStack" component={NewsStack} options={{ title: 'Новини' }} />
            <Drawer.Screen name="Contacts" component={ContactsScreen} options={{ title: 'Контакти' }} />
        </Drawer.Navigator>
    );
}

const styles = StyleSheet.create({
    drawer: {
        backgroundColor: '#15161d',
        width: 300,
    },
    drawerHeader: {
        backgroundColor: '#f3f0e8',
        elevation: 0,
        shadowOpacity: 0,
    },
    drawerHeaderTitle: {
        color: '#20232a',
        fontWeight: '900',
        fontSize: 20,
    },
    drawerLabel: {
        fontSize: 16,
        fontWeight: '800',
        marginLeft: -12,
    },
    stackHeader: {
        backgroundColor: '#101820',
        elevation: 0,
        shadowOpacity: 0,
    },
    stackHeaderTitle: {
        fontWeight: '900',
        fontSize: 18,
    },
    detailsScreen: {
        flex: 1,
        backgroundColor: '#f3f0e8',
    },
    detailsImage: {
        width: '100%',
        height: 260,
        backgroundColor: '#ddd6c6',
    },
    detailsContent: {
        margin: 18,
        padding: 18,
        borderRadius: 18,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e2dacb',
    },
    detailsLabel: {
        alignSelf: 'flex-start',
        overflow: 'hidden',
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 999,
        backgroundColor: '#2ec4b6',
        color: '#10201f',
        fontSize: 12,
        fontWeight: '900',
        marginBottom: 12,
    },
    detailsTitle: {
        color: '#1d252c',
        fontSize: 28,
        fontWeight: '900',
        marginBottom: 12,
    },
    detailsDescription: {
        color: '#4f5c65',
        fontSize: 17,
        lineHeight: 25,
    },
});
