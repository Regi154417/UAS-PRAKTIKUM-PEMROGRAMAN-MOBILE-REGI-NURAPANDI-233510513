import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../context/CartContext';
import { COLORS, SPACING, RADIUS, FONT, SHADOW } from '../../constants/theme';

export default function CartScreen() {
  const { wishlist, removeItem } = useCart();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wishlist</Text>
        <Text style={styles.headerSubtitle}>{wishlist.length} barang tersimpan</Text>
      </View>

      <FlatList
        data={wishlist}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="heart-outline" size={48} color={COLORS.textLight} />
            <Text style={styles.emptyText}>Belum ada barang di wishlist</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.price}>${item.price}</Text>
            </View>
            <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.removeBtn}>
              <Ionicons name="trash-outline" size={18} color={COLORS.error} />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SPACING.lg, paddingTop: SPACING.xl },
  headerTitle: { fontSize: FONT.size.xxl, fontWeight: FONT.weight.bold, color: COLORS.text },
  headerSubtitle: { fontSize: FONT.size.sm, color: COLORS.textLight, marginTop: 2 },
  list: { padding: SPACING.md, flexGrow: 1 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: SPACING.sm, marginBottom: SPACING.sm, ...SHADOW.card },
  image: { width: 60, height: 60, borderRadius: RADIUS.sm, backgroundColor: COLORS.background },
  info: { flex: 1, marginLeft: SPACING.sm },
  title: { fontSize: FONT.size.sm, fontWeight: FONT.weight.semibold, color: COLORS.text },
  price: { fontSize: FONT.size.md, fontWeight: FONT.weight.bold, color: COLORS.primary, marginTop: 2 },
  removeBtn: { padding: SPACING.sm },
  empty: { alignItems: 'center', justifyContent: 'center', marginTop: SPACING.xxl },
  emptyText: { color: COLORS.textLight, marginTop: SPACING.sm },
});