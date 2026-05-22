import React from 'react';
import { SectionList, View, Text, StyleSheet } from 'react-native';

const CONTACTS = [
    { title: 'А', data: ['Андрій', 'Антон', 'Аліна'] },
    { title: 'Б', data: ['Богдан', 'Борис'] },
    { title: 'В', data: ['Віктор', 'Валерія', 'Василь'] },
];

const ContactsScreen = () => {
    return (
        <View style={styles.container}>
            <SectionList
                sections={CONTACTS}
                contentContainerStyle={styles.listContent}
                keyExtractor={(item, index) => item + index}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <View style={styles.initialCircle}>
                            <Text style={styles.initial}>{item.charAt(0)}</Text>
                        </View>
                        <Text style={styles.text}>{item}</Text>
                    </View>
                )}
                renderSectionHeader={({ section: { title } }) => (
                    <View style={styles.header}>
                        <Text style={styles.headerText}>{title}</Text>
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101820',
    },
    listContent: {
        padding: 16,
        paddingBottom: 28,
    },
    header: {
        alignSelf: 'flex-start',
        minWidth: 44,
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 14,
        backgroundColor: '#ffb84d',
        marginTop: 12,
        marginBottom: 10,
    },
    headerText: {
        color: '#101820',
        fontSize: 18,
        fontWeight: '900',
        textAlign: 'center',
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        borderRadius: 16,
        backgroundColor: '#1b2733',
        borderWidth: 1,
        borderColor: '#2c3b49',
        marginBottom: 10,
    },
    initialCircle: {
        width: 42,
        height: 42,
        borderRadius: 21,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#2ec4b6',
        marginRight: 12,
    },
    initial: {
        color: '#101820',
        fontWeight: '900',
        fontSize: 17,
    },
    text: {
        color: '#f8f7f2',
        fontSize: 17,
        fontWeight: '700',
    },
});

export default ContactsScreen;
