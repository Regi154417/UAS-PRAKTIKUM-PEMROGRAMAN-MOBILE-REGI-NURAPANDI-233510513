import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { validatePassword } from '../../utils/validation';
import { loginUser } from '../../api/productApi';
import { COLORS, SPACING, FONT } from '../../constants/theme';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const usernameError = !username ? 'Username wajib diisi' : null;
    const passwordError = validatePassword(password);
    if (usernameError || passwordError) {
      setErrors({ username: usernameError, password: passwordError });
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const data = await loginUser(username, password);
      await login({ id: data.id, username: data.username, email: data.email, image: data.image });
    } catch (e) {
      Alert.alert('Login Gagal', 'Username atau password salah. Gunakan akun demo: emilys / emilyspass');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logoWrap}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>KM</Text>
          </View>
          <Text style={styles.title}>KampusMarket</Text>
          <Text style={styles.subtitle}>Marketplace jual-beli barang bekas mahasiswa</Text>
        </View>

        <View style={styles.form}>
          <InputField label="Username" icon="person-outline" value={username} onChangeText={setUsername} placeholder="Masukkan username" error={errors.username} />
          <InputField label="Password" icon="lock-closed-outline" value={password} onChangeText={setPassword} placeholder="Masukkan password" secureTextEntry error={errors.password} />
          <Button title="Masuk" onPress={handleLogin} loading={loading} style={{ marginTop: SPACING.sm }} />

          <View style={styles.hintBox}>
            <Text style={styles.hintText}>Akun demo DummyJSON: emilys / emilyspass</Text>
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Belum punya akun? </Text>
            <Text style={styles.link} onPress={() => navigation.navigate('Register')}>Daftar</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, padding: SPACING.lg, justifyContent: 'center' },
  logoWrap: { alignItems: 'center', marginBottom: SPACING.xl },
  logoCircle: { width: 72, height: 72, borderRadius: 20, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.md },
  logoText: { color: COLORS.white, fontSize: FONT.size.xl, fontWeight: FONT.weight.bold },
  title: { fontSize: FONT.size.xxl, fontWeight: FONT.weight.bold, color: COLORS.text },
  subtitle: { fontSize: FONT.size.sm, color: COLORS.textLight, textAlign: 'center', marginTop: SPACING.xs, paddingHorizontal: SPACING.lg },
  form: { backgroundColor: COLORS.surface, borderRadius: 20, padding: SPACING.lg },
  hintBox: { backgroundColor: '#F0EEFF', borderRadius: 10, padding: SPACING.sm, marginTop: SPACING.md },
  hintText: { fontSize: FONT.size.xs, color: COLORS.primaryDark, textAlign: 'center' },
  footerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.lg },
  footerText: { color: COLORS.textLight, fontSize: FONT.size.sm },
  link: { color: COLORS.primary, fontWeight: FONT.weight.semibold, fontSize: FONT.size.sm },
});