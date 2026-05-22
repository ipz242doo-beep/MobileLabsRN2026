import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../../store/cart/cartSlice';
import { addOrder } from '../../store/orders/ordersSlice';
import { setUserData } from '../../store/users/usersSlice';

export default function CartScreen() {
    const { items, totalAmount } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState(''); // Додано поле адреси згідно з завданням

    const handleCheckout = () => {
        if (!name || !phone || !address || items.length === 0) {
            Alert.alert('Помилка', 'Заповніть всі поля форми та додайте товари!');
            return;
        }

        const orderData = { items, totalAmount, user: { name, phone, address } };

        dispatch(setUserData({ fullName: name, phone, address }));
        dispatch(addOrder(orderData));
        dispatch(clearCart());

        setName(''); setPhone(''); setAddress('');
        Alert.alert('Успіх!', 'Ваше замовлення успішно оформлено!');
    };

    const renderCartItem = ({ item }) => (
        <View style={styles.cartItem}>
            <View style={styles.itemInfo}>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text style={styles.itemPrice}>{item.price} ₴</Text>
            </View>

            <View style={styles.actions}>
                <View style={styles.quantityControl}>
                    <TouchableOpacity onPress={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))} style={styles.qtyBtn}>
                        <Text style={styles.qtyText}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.qtyValue}>{item.quantity}</Text>
                    <TouchableOpacity onPress={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} style={styles.qtyBtn}>
                        <Text style={styles.qtyText}>+</Text>
                    </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => dispatch(removeFromCart(item.id))} style={styles.deleteBtn}>
                    <Text style={styles.deleteText}>Видалити</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <View style={styles.summaryBar}>
                <Text style={styles.summaryLabel}>Поточне замовлення</Text>
                <Text style={styles.summaryTotal}>{totalAmount} ₴</Text>
            </View>

            {items.length === 0 ? (
                <View style={styles.emptyBox}>
                    <Text style={styles.emptyTitle}>Кошик порожній</Text>
                    <Text style={styles.emptyText}>Додай товари з каталогу, і вони з'являться тут.</Text>
                </View>
            ) : (
                <FlatList
                    data={items}
                    keyExtractor={(item) => item.id}
                    renderItem={renderCartItem}
                    style={styles.list}
                />
            )}

            <View style={styles.checkoutSection}>
                <Text style={styles.formTitle}>Дані доставки</Text>
                <TextInput style={styles.input} placeholder="Ваше ПІБ" value={name} onChangeText={setName} />
                <TextInput style={styles.input} placeholder="Телефон" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
                <TextInput style={styles.input} placeholder="Адреса доставки" value={address} onChangeText={setAddress} />

                <TouchableOpacity style={[styles.checkoutBtn, items.length === 0 && styles.disabledBtn]} onPress={handleCheckout} disabled={items.length === 0}>
                    <Text style={styles.checkoutBtnText}>Оформити замовлення</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#15171C' },
    summaryBar: {
        paddingHorizontal: 18,
        paddingVertical: 18,
        backgroundColor: '#20242C',
        borderBottomWidth: 1,
        borderBottomColor: '#3A4050',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    summaryLabel: { color: '#AEB6C7', fontSize: 14, fontWeight: '700' },
    summaryTotal: { color: '#44D7B6', fontSize: 28, fontWeight: '900' },
    emptyBox: { margin: 18, padding: 24, backgroundColor: '#F4F1E8', borderRadius: 6, borderLeftWidth: 5, borderLeftColor: '#D25D3B' },
    emptyTitle: { fontSize: 21, fontWeight: '900', color: '#1B1F27' },
    emptyText: { marginTop: 6, fontSize: 15, lineHeight: 21, color: '#626A77' },
    list: { padding: 16 },
    cartItem: {
        backgroundColor: '#F4F1E8',
        padding: 16,
        borderRadius: 6,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#2D3340',
        elevation: 3,
    },
    itemInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, gap: 12 },
    itemTitle: { fontSize: 16, fontWeight: '900', color: '#1B1F27', flex: 1 },
    itemPrice: { fontSize: 16, fontWeight: '900', color: '#0E8F7D' },
    actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    quantityControl: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1B1F27', borderRadius: 4 },
    qtyBtn: { paddingHorizontal: 14, paddingVertical: 7 },
    qtyText: { fontSize: 19, fontWeight: '900', color: '#F4F1E8' },
    qtyValue: { fontSize: 16, fontWeight: '900', paddingHorizontal: 10, color: '#44D7B6' },
    deleteBtn: { backgroundColor: '#D25D3B', paddingHorizontal: 13, paddingVertical: 9, borderRadius: 4 },
    deleteText: { color: '#FFFFFF', fontWeight: '900', fontSize: 12 },
    checkoutSection: {
        backgroundColor: '#F4F1E8',
        padding: 18,
        borderTopWidth: 1,
        borderTopColor: '#3A4050',
        elevation: 10,
    },
    formTitle: { fontSize: 19, fontWeight: '900', color: '#1B1F27', marginBottom: 12 },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#C8CED8',
        padding: 13,
        marginBottom: 10,
        borderRadius: 4,
        fontSize: 16,
        color: '#1B1F27',
    },
    checkoutBtn: { backgroundColor: '#0E8F7D', padding: 15, borderRadius: 4, alignItems: 'center', marginTop: 5 },
    disabledBtn: { backgroundColor: '#73808F' },
    checkoutBtnText: { color: '#FFFFFF', fontSize: 18, fontWeight: '900' }
});
