import React, { useState } from 'react';
import { FlatList, View, Text, Image, StyleSheet, RefreshControl } from 'react-native';
import { NEWS_DATA } from '../data/mockData';

const MainScreen = ({ navigation }) => {
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 2000); // Імітація запиту
    };

    const renderItem = ({ item }) => (
        <View style={styles.item} onTouchEnd={() => navigation.navigate('Details', { item })}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.textBlock}>
                <Text style={styles.badge}>Новини ZTU</Text>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
            </View>
        </View>
    );

    return (
        <FlatList
            style={styles.list}
            contentContainerStyle={styles.listContent}
            data={NEWS_DATA}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    tintColor="#ff9f1c"
                    colors={['#ff9f1c', '#2ec4b6']}
                />
            }
            initialNumToRender={10}
            maxToRenderPerBatch={5}
            windowSize={5}
            ListHeaderComponent={
                <View style={styles.headerWrap}>
                    <Text style={styles.kicker}>Лабораторна робота</Text>
                    <Text style={styles.header}>Стрічка новин</Text>
                </View>
            }
        />
    );
};

const styles = StyleSheet.create({
    list: {
        flex: 1,
        backgroundColor: '#f3f0e8',
    },
    listContent: {
        padding: 16,
        paddingBottom: 28,
    },
    headerWrap: {
        paddingVertical: 20,
        paddingHorizontal: 4,
    },
    kicker: {
        color: '#0f8b8d',
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 0,
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    header: {
        color: '#20232a',
        fontSize: 32,
        fontWeight: '900',
    },
    item: {
        flexDirection: 'row',
        padding: 14,
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 18,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#e2dacb',
        shadowColor: '#000000',
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 5 },
        elevation: 3,
    },
    image: {
        width: 82,
        height: 82,
        marginRight: 14,
        borderRadius: 16,
        backgroundColor: '#ddd6c6',
    },
    textBlock: {
        flex: 1,
    },
    badge: {
        alignSelf: 'flex-start',
        overflow: 'hidden',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 999,
        backgroundColor: '#ffe3a3',
        color: '#8a5300',
        fontSize: 11,
        fontWeight: '800',
        marginBottom: 8,
    },
    title: {
        color: '#1d252c',
        fontWeight: '900',
        fontSize: 18,
        marginBottom: 6,
    },
    description: {
        color: '#626a73',
        fontSize: 14,
        lineHeight: 20,
    },
});

export default MainScreen;
