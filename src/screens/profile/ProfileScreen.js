import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { COLORS, SPACING, RADIUS, FONT, SHADOW } from '../../constants/theme';

const STUDENT = {
  name: 'Regi Nurapandi',
  npm: '233510513',
  prodi: 'Teknik Informatika',
  universitas: 'Universitas Islam Riau',
};

// Avatar otomatis dari inisial nama. Kalau mau pakai foto asli:
// 1. Taruh file foto di folder assets/, misal assets/profile.jpg
// 2. Ganti baris di bawah jadi: const AVATAR_SOURCE = require('../../../assets/profile.jpg');
//    lalu ganti source={{ uri: AVATAR_URI }} di bawah jadi source={AVATAR_SOURCE}
const AVATAR_SOURCE = require('../../../assets/profile.jpg');

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Keluar', 'Yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: logout },
    ]);
  };

  const infoItems = [
    { icon: 'card-outline', label: 'NPM', value: STUDENT.npm },
    { icon: 'school-outline', label: 'Program Studi', value: STUDENT.prodi },
    { icon: 'business-outline', label: 'Universitas', value: STUDENT.universitas },
    { icon: 'mail-outline', label: 'Email Akun', value: user?.email || '-' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: SPACING.xl }}>
      <View style={styles.header}>
        <Image source={AVATAR_SOURCE} style={styles.avatar} />
        <Text style={styles.name}>{STUDENT.name}</Text>
        <Text style={styles.username}>@{user?.username || 'mahasiswa'}</Text>
      </View>

      <View style={styles.card}>
        {infoItems.map((item, index) => (
          <View key={item.label} style={[styles.infoRow, index !== infoItems.length - 1 && styles.infoBorder]}>
            <View style={styles.infoIcon}>
              <Ionicons name={item.icon} size={18} color={COLORS.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.infoLabel}>{item.label}</Text>
              <Text style={styles.infoValue}>{item.value}</Text>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
        <Text style={styles.logoutText}>Keluar</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>KampusMarket • UAS Praktikum Pemrograman Mobile</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { alignItems: 'center', paddingTop: SPACING.xxl, paddingBottom: SPACING.lg, backgroundColor: COLORS.primary, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  avatar: { width: 96, height: 96, borderRadius: 48, borderWidth: 3, borderColor: COLORS.white },
  name: { fontSize: FONT.size.xl, fontWeight: FONT.weight.bold, color: COLORS.white, marginTop: SPACING.md },
  username: { fontSize: FONT.size.sm, color: '#E0DBFF', marginTop: 2 },
  card: { backgroundColor: COLORS.surface, marginHorizontal: SPACING.lg, marginTop: -SPACING.lg, borderRadius: RADIUS.lg, padding: SPACING.md, ...SHADOW.card },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: SPACING.sm },
  infoBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  infoIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#F0EEFF', alignItems: 'center', justifyContent: 'center', marginRight: SPACING.sm },
  infoLabel: { fontSize: FONT.size.xs, color: COLORS.textLight },
  infoValue: { fontSize: FONT.size.sm, fontWeight: FONT.weight.semibold, color: COLORS.text, marginTop: 1 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.surface, marginHorizontal: SPACING.lg, marginTop: SPACING.lg, borderRadius: RADIUS.md, height: 50, borderWidth: 1, borderColor: '#FFD2D2' },
  logoutText: { color: COLORS.error, fontWeight: FONT.weight.semibold, marginLeft: SPACING.sm },
  footer: { textAlign: 'center', color: COLORS.textLight, fontSize: FONT.size.xs, marginTop: SPACING.xl },
});