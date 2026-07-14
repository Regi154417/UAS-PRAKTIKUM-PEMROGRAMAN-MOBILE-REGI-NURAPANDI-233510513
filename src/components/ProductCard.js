import React from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, FONT, SHADOW } from '../constants/theme';

export default function ProductCard({ product, onPress, onToggleWishlist, isWishlisted }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={onPress}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />
      <TouchableOpacity style={styles.heart} onPress={onToggleWishlist}>
        <Ionicons name={isWishlisted ? 'heart' : 'heart-outline'} size={18} color={isWishlisted ? COLORS.accent : COLORS.textLight} />
      </TouchableOpacity>
      <View style={styles.info}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
        <View style={styles.row}>
          <Text style={styles.price}>${product.price}</Text>
          <View style={styles.ratingBox}>
            <Ionicons name="star" size={12} color={COLORS.warning} />
            <Text style={styles.rating}>{product.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, margin: SPACING.xs, overflow: 'hidden', ...SHADOW.card },
  image: { width: '100%', height: 120, backgroundColor: COLORS.background },
  heart: { position: 'absolute', top: SPACING.sm, right: SPACING.sm, backgroundColor: COLORS.white, borderRadius: RADIUS.full, padding: 6 },
  info: { padding: SPACING.sm },
  category: { fontSize: FONT.size.xs, color: COLORS.textLight, textTransform: 'capitalize' },
  title: { fontSize: FONT.size.sm, fontWeight: FONT.weight.semibold, color: COLORS.text, marginVertical: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: SPACING.xs },
  price: { fontSize: FONT.size.md, fontWeight: FONT.weight.bold, color: COLORS.primary },
  ratingBox: { flexDirection: 'row', alignItems: 'center' },
  rating: { fontSize: FONT.size.xs, color: COLORS.textLight, marginLeft: 2 },
});