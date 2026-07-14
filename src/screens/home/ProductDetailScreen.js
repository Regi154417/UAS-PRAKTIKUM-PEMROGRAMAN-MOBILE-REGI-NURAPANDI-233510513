import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Button from '../../components/Button';
import { useCart } from '../../context/CartContext';
import { COLORS, SPACING, FONT, SHADOW } from '../../constants/theme';

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;
  const { toggleItem, isInWishlist } = useCart();
  const wishlisted = isInWishlist(product.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: SPACING.xl }}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.category}>{product.category}</Text>
          <TouchableOpacity onPress={() => toggleItem(product)} style={styles.heartBtn}>
            <Ionicons name={wishlisted ? 'heart' : 'heart-outline'} size={22} color={wishlisted ? COLORS.accent : COLORS.textLight} />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{product.title}</Text>

        <View style={styles.row}>
          <Text style={styles.price}>${product.price}</Text>
          <View style={styles.ratingBox}>
            <Ionicons name="star" size={14} color={COLORS.warning} />
            <Text style={styles.rating}>{product.rating} • stok {product.stock}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Deskripsi</Text>
        <Text style={styles.description}>{product.description}</Text>

        {product.brand && (
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Merek</Text>
            <Text style={styles.infoValue}>{product.brand}</Text>
          </View>
        )}

        <Button
          title={wishlisted ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist'}
          variant={wishlisted ? 'outline' : 'primary'}
          onPress={() => toggleItem(product)}
          style={{ marginTop: SPACING.lg }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  image: { width: '100%', height: 280, backgroundColor: COLORS.surface },
  content: { backgroundColor: COLORS.surface, marginTop: -20, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: SPACING.lg, ...SHADOW.card },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { fontSize: FONT.size.sm, color: COLORS.primary, textTransform: 'capitalize', fontWeight: FONT.weight.semibold },
  heartBtn: { padding: 4 },
  title: { fontSize: FONT.size.xl, fontWeight: FONT.weight.bold, color: COLORS.text, marginTop: SPACING.xs },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: SPACING.sm },
  price: { fontSize: FONT.size.xxl, fontWeight: FONT.weight.bold, color: COLORS.primary },
  ratingBox: { flexDirection: 'row', alignItems: 'center' },
  rating: { fontSize: FONT.size.xs, color: COLORS.textLight, marginLeft: 4 },
  sectionTitle: { fontSize: FONT.size.md, fontWeight: FONT.weight.semibold, color: COLORS.text, marginTop: SPACING.lg, marginBottom: SPACING.xs },
  description: { fontSize: FONT.size.sm, color: COLORS.textLight, lineHeight: 20 },
  infoBox: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: SPACING.sm, borderTopWidth: 1, borderTopColor: COLORS.border, marginTop: SPACING.md },
  infoLabel: { color: COLORS.textLight, fontSize: FONT.size.sm },
  infoValue: { color: COLORS.text, fontSize: FONT.size.sm, fontWeight: FONT.weight.semibold },
});