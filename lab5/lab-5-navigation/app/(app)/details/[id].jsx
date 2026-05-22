import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useProducts } from '../../../context/ProductContext';

const author = 'Довгач Олександр | ipz242_doo@student.ztu.edu.ua';

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
    const { getProduct } = useProducts();
    const product = getProduct(id);

    if (!product) {
        return <Text style={styles.error}>Товар не знайдено</Text>;
    }
    return (
        <View style={styles.container}>
            <View style={styles.badge}>
                <Text style={styles.badgeText}>Обраний товар</Text>
            </View>
            <View style={styles.productPanel}>
                <Text style={styles.icon}>{product.image}</Text>
                <Text style={styles.title}>{product.name}</Text>
                <Text style={styles.price}>${product.price}</Text>
                <Text style={styles.desc}>{product.description}</Text>
            </View>
            <Text style={styles.author}>{author}</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101820',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 22,
    },
    badge: {
        backgroundColor: '#f6c453',
        borderRadius: 4,
        paddingHorizontal: 14,
        paddingVertical: 8,
        marginBottom: 14,
    },
    badgeText: {
        color: '#101820',
        fontWeight: '900',
        textTransform: 'uppercase',
        fontSize: 12,
    },
    productPanel: {
        width: '100%',
        maxWidth: 430,
        backgroundColor: '#ffffff',
        borderRadius: 6,
        padding: 26,
        alignItems: 'center',
        borderTopWidth: 6,
        borderTopColor: '#0f8b8d',
    },
    icon: {
        fontSize: 96,
        marginBottom: 16,
    },
    title: {
        color: '#101820',
        fontSize: 30,
        fontWeight: '900',
        marginBottom: 10,
        textAlign: 'center',
    },
    price: {
        color: '#d85430',
        fontSize: 28,
        fontWeight: '900',
        marginBottom: 18,
    },
    desc: {
        color: '#44515d',
        fontSize: 16,
        lineHeight: 24,
        textAlign: 'center',
    },
    author: {
        color: '#b9c5d1',
        fontSize: 13,
        marginTop: 18,
        textAlign: 'center',
    },
    error: {
        flex: 1,
        backgroundColor: '#101820',
        color: '#f6c453',
        textAlign: 'center',
        paddingTop: 80,
        fontSize: 20,
        fontWeight: '800',
    }
});
