import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../../store/cart/cartSlice';

export default function CatalogScreen() {
    const products = useSelector((state) => state.products.items);
    const dispatch = useDispatch();

    const handleAddToCart = (item) => {
        dispatch(addToCart(item));
        // Додаємо візуальне підтвердження для користувача
        Alert.alert('Успіх', `Товар "${item.name}" додано до кошика!`);
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.infoContainer}>
                <Text style={styles.category}>MYSTORE PICK</Text>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.desc}>{item.description}</Text>
                <View style={styles.buyRow}>
                    <Text style={styles.price}>{item.price} ₴</Text>

                    <TouchableOpacity style={styles.button} onPress={() => handleAddToCart(item)}>
                        <Text style={styles.buttonText}>Додати</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.hero}>
                <Text style={styles.heroKicker}>Нова добірка</Text>
                <Text style={styles.heroTitle}>Техніка для щоденного ритму</Text>
                <Text style={styles.heroText}>Обери товар, додай у кошик та оформи замовлення за хвилину.</Text>
            </View>
            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#15171C' },
    hero: {
        paddingHorizontal: 18,
        paddingTop: 22,
        paddingBottom: 18,
        backgroundColor: '#20242C',
        borderBottomWidth: 1,
        borderBottomColor: '#3A4050',
    },
    heroKicker: { color: '#44D7B6', fontSize: 12, fontWeight: '800', letterSpacing: 0, textTransform: 'uppercase' },
    heroTitle: { color: '#F4F1E8', fontSize: 28, lineHeight: 34, fontWeight: '900', marginTop: 7 },
    heroText: { color: '#AEB6C7', fontSize: 15, lineHeight: 21, marginTop: 8 },
    list: { padding: 16, paddingBottom: 28 },
    card: {
        backgroundColor: '#F4F1E8',
        borderRadius: 6,
        marginBottom: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#2D3340',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.18,
        shadowRadius: 12,
    },
    image: { width: '100%', height: 170, resizeMode: 'cover', backgroundColor: '#CED6E0' },
    infoContainer: { padding: 16 },
    category: { color: '#D25D3B', fontSize: 11, fontWeight: '900', marginBottom: 5 },
    title: { fontSize: 21, fontWeight: '900', color: '#1B1F27' },
    desc: { color: '#626A77', marginTop: 7, fontSize: 14, lineHeight: 20 },
    buyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
    price: { fontSize: 24, fontWeight: '900', color: '#0E8F7D' },
    button: {
        backgroundColor: '#1B1F27',
        paddingVertical: 11,
        paddingHorizontal: 18,
        borderRadius: 4,
        alignItems: 'center',
        minWidth: 96,
    },
    buttonText: { color: '#F4F1E8', fontSize: 15, fontWeight: '900' }
});
