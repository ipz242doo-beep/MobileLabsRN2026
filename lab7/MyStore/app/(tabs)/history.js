import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

export default function HistoryScreen() {
    const history = useSelector((state) => state.orders.history);

    const renderOrder = ({ item }) => (
        <View style={styles.orderCard}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.status}>Оформлено</Text>
                    <Text style={styles.date}>{new Date(item.date).toLocaleDateString()} {new Date(item.date).toLocaleTimeString()}</Text>
                </View>
                <Text style={styles.orderId}>#{item.orderId.slice(-6)}</Text>
            </View>

            <View style={styles.userInfo}>
                <Text style={styles.userText}>{item.user.name}</Text>
                <Text style={styles.userText}>{item.user.phone}</Text>
                <Text style={styles.userText}>{item.user.address}</Text>
            </View>

            <View style={styles.divider} />

            {item.items.map((prod, index) => (
                <View key={index} style={styles.productRow}>
                    <Text style={styles.productName}>{prod.name} (x{prod.quantity})</Text>
                    <Text style={styles.productPrice}>{prod.price * prod.quantity} ₴</Text>
                </View>
            ))}

            <View style={styles.divider} />

            <Text style={styles.total}>Всього: {item.totalAmount} ₴</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.topPanel}>
                <Text style={styles.screenTitle}>Історія покупок</Text>
                <Text style={styles.screenText}>Тут зберігаються всі оформлені замовлення.</Text>
            </View>
            {history.length === 0 ? (
                <Text style={styles.empty}>Замовлень ще немає</Text>
            ) : (
                <FlatList
                    data={history}
                    keyExtractor={(item) => item.orderId}
                    renderItem={renderOrder}
                    contentContainerStyle={styles.list}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#15171C' },
    topPanel: {
        paddingHorizontal: 18,
        paddingTop: 22,
        paddingBottom: 18,
        backgroundColor: '#20242C',
        borderBottomWidth: 1,
        borderBottomColor: '#3A4050',
    },
    screenTitle: { color: '#F4F1E8', fontSize: 28, fontWeight: '900' },
    screenText: { color: '#AEB6C7', fontSize: 15, lineHeight: 21, marginTop: 7 },
    list: { padding: 16, paddingBottom: 28 },
    empty: { textAlign: 'center', marginTop: 44, fontSize: 17, color: '#AEB6C7', fontWeight: '700' },
    orderCard: {
        backgroundColor: '#F4F1E8',
        padding: 16,
        marginBottom: 14,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#2D3340',
        elevation: 3,
    },
    header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, alignItems: 'flex-start' },
    status: { color: '#0E8F7D', fontWeight: '900', fontSize: 12, textTransform: 'uppercase' },
    date: { color: '#626A77', fontWeight: '700', marginTop: 3 },
    orderId: { color: '#D25D3B', fontWeight: '900', fontSize: 16 },
    userInfo: { marginBottom: 10 },
    userText: { color: '#1B1F27', marginBottom: 4, fontWeight: '700' },
    divider: { height: 1, backgroundColor: '#D7DCE3', marginVertical: 10 },
    productRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
    productName: { color: '#1B1F27', flex: 1 },
    productPrice: { color: '#1B1F27', fontWeight: '800' },
    total: { fontSize: 19, fontWeight: '900', color: '#0E8F7D', textAlign: 'right', marginTop: 5 }
});
