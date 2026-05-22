import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { Link, router } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const author = 'Довгач Олександр | ipz242_doo@student.ztu.edu.ua';

export default function RegisterScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { register } = useAuth();
    const handleRegister = () => {
        if (password !== confirmPassword) {
            Alert.alert("Помилка", "Паролі не збігаються!");
            return;
        }
        register(email, password, name);
        router.replace('/');
    };
    return (
        <View style={styles.container}>
            <View style={styles.panel}>
                <Text style={styles.kicker}>Новий профіль</Text>
                <Text style={styles.title}>Реєстрація</Text>
                <Text style={styles.author}>{author}</Text>

                <TextInput style={styles.input} placeholder="Ім'я" placeholderTextColor="#8794a1" value={name} onChangeText={setName} />
                <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#8794a1" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
                <TextInput style={styles.input} placeholder="Пароль" placeholderTextColor="#8794a1" secureTextEntry value={password} onChangeText={setPassword} />
                <TextInput style={styles.input} placeholder="Підтвердження паролю" placeholderTextColor="#8794a1" secureTextEntry value={confirmPassword} onChangeText={setConfirmPassword} />

                <TouchableOpacity style={styles.primaryButton} onPress={handleRegister}>
                    <Text style={styles.primaryText}>Зареєструватися</Text>
                </TouchableOpacity>

                <Link href="/login" style={styles.link}>Вже є акаунт? Увійти</Link>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101820',
        justifyContent: 'center',
        padding: 20,
    },
    panel: {
        width: '100%',
        maxWidth: 440,
        alignSelf: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 6,
        padding: 24,
        borderLeftWidth: 8,
        borderLeftColor: '#0f8b8d',
    },
    kicker: {
        color: '#d85430',
        fontSize: 13,
        fontWeight: '900',
        textTransform: 'uppercase',
    },
    title: {
        color: '#101820',
        fontSize: 30,
        fontWeight: '900',
        marginTop: 6,
    },
    author: {
        color: '#66717d',
        fontSize: 13,
        marginTop: 8,
        marginBottom: 24,
        lineHeight: 18,
    },
    input: {
        backgroundColor: '#f3f6f8',
        borderWidth: 1,
        borderColor: '#d7dee5',
        paddingHorizontal: 14,
        paddingVertical: 13,
        marginBottom: 12,
        borderRadius: 4,
        color: '#101820',
        fontSize: 16,
    },
    primaryButton: {
        backgroundColor: '#0f8b8d',
        borderRadius: 4,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 4,
    },
    primaryText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '900',
    },
    link: {
        marginTop: 18,
        color: '#d85430',
        textAlign: 'center',
        fontWeight: '700',
    },
});
