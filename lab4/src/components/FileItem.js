import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

export default function FileItem({ item, onPress, onLongPress }) {
    return (
        <TouchableOpacity
            style={styles.itemContainer}
            onPress={onPress}
            onLongPress={onLongPress}
        >
            <Text style={styles.icon}>{item.isDirectory ? '📁' : '📄'}</Text>
            <View style={styles.textContainer}>
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                {!item.isDirectory && (
                    <Text style={styles.itemSize}>{(item.size / 1024).toFixed(1)} KB</Text>
                )}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        marginBottom: 10,
        backgroundColor: '#172033',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#26334b',
    },
    icon: {
        width: 42,
        height: 42,
        lineHeight: 42,
        textAlign: 'center',
        fontSize: 23,
        marginRight: 12,
        borderRadius: 8,
        backgroundColor: '#26334b',
    },
    textContainer: {
        flex: 1,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '800',
        color: '#f7f1df',
    },
    itemSize: {
        fontSize: 12,
        color: '#77d7bd',
        marginTop: 4,
    }
});
