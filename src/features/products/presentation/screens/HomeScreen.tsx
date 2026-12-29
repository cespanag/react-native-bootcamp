
import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useHomeProducts } from '../hooks/useHomeProducts';
import { ProductCarousel } from '../components/ProductCarousel';

export default function HomeScreen() {
  const { products, loading, error } = useHomeProducts();
  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return products;
    }

    return products.filter(product =>
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query),
    );
  }, [products, search]);

  const newArrivals = useMemo(
    () => filteredProducts.slice(0, 10),
    [filteredProducts],
  );

  const hotDeals = useMemo(
    () =>
      [...filteredProducts]
        .sort(
          (a, b) =>
            b.discountPercentage - a.discountPercentage,
        )
        .slice(0, 10),
    [filteredProducts],
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#4F936B" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.logo}>Trendify</Text>
          <Pressable
            onPress={() => Alert.alert('Notificaciones')}
            style={styles.notificationButton}
            >
            <Image
                source={require('../../../../assets/icons/bell.png')}
                style={styles.notificationIcon}
                resizeMode="contain"
            />
            </Pressable>
        </View>

        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search Trends..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>30% OFF</Text>
          <Text style={styles.bannerSubtitle}>
            Today's Special!
          </Text>
          <Text style={styles.bannerDescription}>
            Get discount for every order.
            Only valid for today.
          </Text>
        </View>

        <ProductCarousel
          title="Discover"
          products={filteredProducts.slice(0, 10)}
          onProductPress={product =>
            Alert.alert(product.title, product.description)
          }
        />

        <ProductCarousel
          title="New Arrival"
          products={newArrivals}
          onProductPress={product =>
            Alert.alert(product.title, product.description)
          }
        />

        <ProductCarousel
          title="Hot Deals This Week"
          products={hotDeals}
          onProductPress={product =>
            Alert.alert(product.title, product.description)
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: '#DC2626',
    fontSize: 15,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  notification: {
    fontSize: 26,
    color: '#111827',
  },
  searchContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#F7F8FA',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 48,
  },
  searchIcon: {
    fontSize: 24,
    color: '#9CA3AF',
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },
  banner: {
    marginHorizontal: 20,
    padding: 20,
    backgroundColor: '#4F936B',
    borderRadius: 12,
    minHeight: 150,
    justifyContent: 'center',
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
  },
  bannerSubtitle: {
    color: '#FFFFFF',
    fontSize: 15,
    marginTop: 6,
  },
  bannerDescription: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 8,
    maxWidth: 190,
    lineHeight: 18,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    },

    notificationIcon: {
    width: 24,
    height: 24,
    },
});
