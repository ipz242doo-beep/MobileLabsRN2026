import { useState } from 'react';
import { Alert, View, Text, FlatList, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductContext';

const author = {
    name: 'Довгач Олександр',
    email: 'ipz242_doo@student.ztu.edu.ua',
};

export default function CatalogScreen() {
    const { logout } = useAuth();
    const { products, addProduct, deleteProduct } = useProducts();
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [image, setImage] = useState('');
    const [description, setDescription] = useState('');

    const resetForm = () => {
        setName('');
        setPrice('');
        setImage('');
        setDescription('');
    };

    const handleAddProduct = () => {
        if (!name.trim() || !price.trim() || !description.trim()) {
            Alert.alert('Помилка', 'Заповни назву, ціну та опис товару.');
            return;
        }

        if (Number.isNaN(Number(price))) {
            Alert.alert('Помилка', 'Ціна має бути числом.');
            return;
        }

        addProduct({
            name: name.trim(),
            price: price.trim(),
            image: image.trim(),
            description: description.trim(),
        });
        resetForm();
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.eyebrow}>Lab 5 Navigation</Text>
                    <Text style={styles.title}>Техно-вітрина</Text>
                    <Text style={styles.author}>{author.name} | {author.email}</Text>
                </View>

                <TouchableOpacity style={styles.logoutButton} onPress={logout}>
                    <Text style={styles.logoutText}>Вийти</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.form}>
                <Text style={styles.formTitle}>Додати товар</Text>
                <View style={styles.formRow}>
                    <TextInput
                        style={[styles.input, styles.nameInput]}
                        placeholder="Назва"
                        placeholderTextColor="#8794a1"
                        value={name}
                        onChangeText={setName}
                    />
                    <TextInput
                        style={[styles.input, styles.priceInput]}
                        placeholder="Ціна"
                        placeholderTextColor="#8794a1"
                        value={price}
                        onChangeText={setPrice}
                        keyboardType="numeric"
                    />
                </View>
                <TextInput
                    style={styles.input}
                    placeholder="Emoji або короткий символ"
                    placeholderTextColor="#8794a1"
                    value={image}
                    onChangeText={setImage}
                />
                <TextInput
                    style={[styles.input, styles.descriptionInput]}
                    placeholder="Опис товару"
                    placeholderTextColor="#8794a1"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                />
                <TouchableOpacity style={styles.addButton} onPress={handleAddProduct}>
                    <Text style={styles.addButtonText}>Додати товар</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={<Text style={styles.empty}>Товарів поки немає.</Text>}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.iconWrap}>
                            <Text style={styles.icon}>{item.image}</Text>
                        </View>
                        <View style={styles.cardInfo}>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text style={styles.description} numberOfLines={1}>{item.description}</Text>
                            <Text style={styles.price}>${item.price}</Text>
                            <View style={styles.actions}>
                                <Link href={`/details/${item.id}`} asChild>
                                    <TouchableOpacity style={styles.detailsButton}>
                                        <Text style={styles.detailsText}>Деталі</Text>
                                    </TouchableOpacity>
                                </Link>
                                <TouchableOpacity style={styles.deleteButton} onPress={() => deleteProduct(item.id)}>
                                    <Text style={styles.deleteText}>Видалити</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101820',
        paddingHorizontal: 18,
        paddingTop: 22,
    },
    header: {
        backgroundColor: '#f6c453',
        borderRadius: 6,
        padding: 18,
        marginBottom: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 14,
    },
    eyebrow: {
        color: '#31414f',
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    title: {
        color: '#101820',
        fontSize: 30,
        fontWeight: '900',
        marginTop: 4,
    },
    author: {
        color: '#31414f',
        fontSize: 13,
        marginTop: 8,
        lineHeight: 18,
    },
    logoutButton: {
        backgroundColor: '#101820',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 4,
    },
    logoutText: {
        color: '#ffffff',
        fontWeight: '800',
    },
    form: {
        backgroundColor: '#ffffff',
        borderRadius: 6,
        padding: 14,
        marginBottom: 14,
        borderLeftWidth: 6,
        borderLeftColor: '#0f8b8d',
    },
    formTitle: {
        color: '#101820',
        fontSize: 18,
        fontWeight: '900',
        marginBottom: 12,
    },
    formRow: {
        flexDirection: 'row',
        gap: 10,
    },
    input: {
        backgroundColor: '#f3f6f8',
        borderWidth: 1,
        borderColor: '#d7dee5',
        borderRadius: 4,
        color: '#101820',
        fontSize: 15,
        paddingHorizontal: 12,
        paddingVertical: 11,
        marginBottom: 10,
    },
    nameInput: {
        flex: 1,
    },
    priceInput: {
        width: 110,
    },
    descriptionInput: {
        minHeight: 70,
        textAlignVertical: 'top',
    },
    addButton: {
        backgroundColor: '#0f8b8d',
        borderRadius: 4,
        alignItems: 'center',
        paddingVertical: 13,
    },
    addButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '900',
    },
    list: {
        paddingBottom: 24,
        gap: 12,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 6,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.18,
        shadowRadius: 18,
        elevation: 5,
    },
    iconWrap: {
        width: 66,
        height: 66,
        borderRadius: 6,
        backgroundColor: '#e9f5f2',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    icon: {
        fontSize: 38,
    },
    cardInfo: {
        flex: 1,
    },
    name: {
        color: '#101820',
        fontSize: 20,
        fontWeight: '900',
    },
    description: {
        color: '#66717d',
        fontSize: 13,
        marginTop: 4,
    },
    price: {
        color: '#0f8b8d',
        fontSize: 18,
        fontWeight: '900',
        marginTop: 10,
    },
    actions: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 14,
        flexWrap: 'wrap',
    },
    detailsButton: {
        backgroundColor: '#101820',
        borderRadius: 4,
        paddingHorizontal: 14,
        paddingVertical: 9,
    },
    detailsText: {
        color: '#ffffff',
        fontWeight: '800',
    },
    deleteButton: {
        backgroundColor: '#d85430',
        borderRadius: 4,
        paddingHorizontal: 14,
        paddingVertical: 9,
    },
    deleteText: {
        color: '#ffffff',
        fontWeight: '800',
    },
    empty: {
        color: '#b9c5d1',
        textAlign: 'center',
        paddingVertical: 30,
        fontSize: 16,
    },
});
