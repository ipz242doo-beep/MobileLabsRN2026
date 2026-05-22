import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function NotFoundScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Помилка 404: Екран не знайдено</Text>
            <Link href="/" style={styles.link}>Повернутися на головну</Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    text: { fontSize: 18, marginBottom: 20 },
    link: { color: 'blue', fontSize: 16, textDecorationLine: 'underline' }
});