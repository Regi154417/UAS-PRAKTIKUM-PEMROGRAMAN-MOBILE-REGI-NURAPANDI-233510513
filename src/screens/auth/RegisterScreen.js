import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { validateName, validateEmail, validatePassword } from '../../utils/validation';
import { COLORS, SPACING, FONT } from '../../constants/theme';

const BASE_URL = 'https://dummyjson.com';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (nameError || emailError || passwordError) {
      setErrors({ name: nameError, email: emailError, password: passwordError });
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/users/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName: name, email, password }),
      });
      if (!res.ok) throw new Error('Gagal mendaftar');
      await res.json();
      Alert.alert('Berhasil', 'Akun berhasil dibuat. Silakan login dengan akun demo.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (e) {
      Alert.alert('Gagal', 'Terjadi kesalahan saat mendaftar. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Buat Akun</Text>
        <Text style={styles.subtitle}>Gabung dan mulai jual-beli di kampusmu</Text>

        <View style={styles.form}>
          <InputField label="Nama Lengkap" icon="person-outline" value={name} onChangeText={setName} placeholder="Nama kamu" autoCapitalize="words" error={errors.name} />
          <InputField label="Email" icon="mail-outline" value={email} onChangeText={setEmail} placeholder="nama@email.com" keyboardType="email-address" error={errors.email} />
          <InputField label="Password" icon="lock-closed-outline" value={password} onChangeText={setPassword} placeholder="Minimal 6 karakter" secureTextEntry error={errors.password} />
          <Button title="Daftar" onPress={handleRegister} loading={loading} style={{ marginTop: SPACING.sm }} />

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Sudah punya akun? </Text>
            <Text style={styles.link} onPress={() => navigation.navigate('Login')}>Masuk</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, padding: SPACING.lg, justifyContent: 'center' },
  title: { fontSize: FONT.size.xxl, fontWeight: FONT.weight.bold, color: COLORS.text, textAlign: 'center' },
  subtitle: { fontSize: FONT.size.sm, color: COLORS.textLight, textAlign: 'center', marginTop: SPACING.xs, marginBottom: SPACING.lg },
  form: { backgroundColor: COLORS.surface, borderRadius: 20, padding: SPACING.lg },
  footerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.lg },
  footerText: { color: COLORS.textLight, fontSize: FONT.size.sm },
  link: { color: COLORS.primary, fontWeight: FONT.weight.semibold, fontSize: FONT.size.sm },
});