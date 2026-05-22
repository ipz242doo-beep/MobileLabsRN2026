import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';

const CustomDrawer = (props) => {
    return (
        <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
            <View style={styles.profileContainer}>
                <View style={styles.avatarFrame}>
                    <Image
                        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
                        style={styles.avatar}
                    />
                </View>
                <Text style={styles.name}>Довгач Олександр</Text>
                <Text style={styles.email}>ipz242_doo@student.ztu.edu.ua</Text>
                <Text style={styles.group}>ІПЗ-24-2</Text>
            </View>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
};

const styles = StyleSheet.create({
    drawerContent: {
        flexGrow: 1,
        backgroundColor: '#15161d',
        paddingTop: 12,
    },
    profileContainer: {
        margin: 16,
        padding: 18,
        borderRadius: 18,
        backgroundColor: '#242733',
        borderWidth: 1,
        borderColor: '#3a4052',
        alignItems: 'flex-start',
    },
    avatarFrame: {
        width: 88,
        height: 88,
        borderRadius: 24,
        backgroundColor: '#ffb84d',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
    },
    avatar: {
        width: 76,
        height: 76,
        borderRadius: 20,
    },
    name: {
        fontSize: 22,
        fontWeight: '800',
        color: '#ffffff',
        marginBottom: 6,
    },
    email: {
        fontSize: 13,
        color: '#9ddfc8',
        marginBottom: 10,
    },
    group: {
        overflow: 'hidden',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 999,
        backgroundColor: '#31384a',
        color: '#ffcf70',
        fontSize: 13,
        fontWeight: '700',
    },
});

export default CustomDrawer;
