import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Link, router } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const author = 'Довгач Олександр | ipz242_doo@student.ztu.edu.ua';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const handleLogin = () => {
        login(email, password);
        router.replace('/');
    };
    return (
        <View style={styles.container}>
            <View style={styles.panel}>
                <Text style={styles.kicker}>Tech shop</Text>
                <Text style={styles.title}>Вхід у кабінет</Text>
                <Text style={styles.author}>{author}</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#8794a1"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Пароль"
                    placeholderTextColor="#8794a1"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
                    <Text style={styles.primaryText}>Увійти</Text>
                </TouchableOpacity>

                <Link href="/register" style={styles.link}>Немає акаунту? Зареєструватися</Link>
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
        maxWidth: 420,
        alignSelf: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 6,
        padding: 24,
        borderLeftWidth: 8,
        borderLeftColor: '#f6c453',
    },
    kicker: {
        color: '#0f8b8d',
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
        backgroundColor: '#d85430',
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
        color: '#0f8b8d',
        textAlign: 'center',
        fontWeight: '700',
    },
});
