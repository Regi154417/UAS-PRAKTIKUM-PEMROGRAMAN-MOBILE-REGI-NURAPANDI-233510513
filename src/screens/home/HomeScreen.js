import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProductCard from '../../components/ProductCard';
import StatusView from '../../components/StatusView';
import { fetchProducts, fetchCategories } from '../../api/productApi';
import { useCart } from '../../context/CartContext';
import useDebounce from '../../hooks/useDebounce';
import { COLORS, SPACING, RADIUS, FONT } from '../../constants/theme';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState('loading');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const { toggleItem, isInWishlist } = useCart();

  const debouncedSearch = useDebounce(search, 350);

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const [prod, cats] = await Promise.all([fetchProducts(100), fetchCategories()]);
      setProducts(prod);
      setCategories(['all', ...cats.slice(0, 10)]);
      setStatus('success');
    } catch (e) {
      setStatus('error');
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.title.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [products, debouncedSearch, activeCategory]);

  return (
    <View style={styles.container}>
      <View style={styles.searchWrap}>
        <Ionicons name="search-outline" size={18} color={COLORS.textLight} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Cari barang bekas..."
          placeholderTextColor={COLORS.textLight}
          style={styles.searchInput}
        />
      </View>

      {status === 'success' && (
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => setActiveCategory(item)} style={[styles.chip, activeCategory === item && styles.chipActive]}>
              <Text style={[styles.chipText, activeCategory === item && styles.chipTextActive]}>
                {item === 'all' ? 'Semua' : item}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}

      {status === 'loading' && <StatusView type="loading" message="Sedang memuat produk..." />}
      {status === 'error' && <StatusView type="error" message="Gagal memuat produk. Periksa koneksi internet." onRetry={loadData} />}
      {status === 'success' && (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<StatusView type="empty" message="Produk tidak ditemukan" />}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { product: item })}
              onToggleWishlist={() => toggleItem(item)}
              isWishlisted={isInWishlist(item.id)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  searchWrap: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.md, marginTop: SPACING.md, paddingHorizontal: SPACING.md,
    height: 46, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border,
  },
  searchInput: { flex: 1, marginLeft: SPACING.sm, fontSize: FONT.size.md, color: COLORS.text },
  categoryList: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.md },
  chip: {
    paddingHorizontal: SPACING.md, height: 34, borderRadius: RADIUS.full, backgroundColor: COLORS.surface,
    borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center', marginRight: SPACING.sm,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: FONT.size.xs, color: COLORS.textLight, textTransform: 'capitalize' },
  chipTextActive: { color: COLORS.white, fontWeight: FONT.weight.semibold },
  list: { paddingHorizontal: SPACING.xs, paddingBottom: SPACING.xl },
});