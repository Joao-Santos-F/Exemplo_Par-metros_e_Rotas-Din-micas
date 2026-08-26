import { Link } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Rotas Dinâmicas</Text>
      <Link href="/usuario/1" style={styles.link}>Usuário 1</Link>
      <Link href="/usuario/2" style={styles.link}>Usuário 2</Link>
      <Link href="/usuario/3" style={styles.link}>Usuário 3</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  titulo: { fontSize: 24, marginBottom: 20 },
  link: { fontSize: 18, color: '#007AFF', marginVertical: 10 },
});
