import React from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Button,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import ProductCard from "../components/ProductCard";
import CartBar from "../components/CartBar";
import { useProducts } from "../hooks/useProducts";
import { useCart } from "../context/CartContext";
import type { Product } from "../types/Product";

type RootStackParamList = {
  Products: undefined;
  Cart: undefined;
};

type ProductsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Products"
>;

export default function ProductListScreen() {
  const { products, loading, error, retry } = useProducts();

  const {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    totalItems,
    totalPrice,
  } = useCart();
  const navigation = useNavigation<ProductsScreenNavigationProp>();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading products...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
        <Button title="Retry" onPress={retry} />
      </View>
    );
  }

  const renderItem = ({ item }: { item: Product }) => {
    const cartItem = cart.find((c) => c.id === item.id);

    return (
      <ProductCard
        product={item}
        quantity={cartItem?.quantity ?? 0}
        onAdd={() => addToCart(item)}
        onIncrease={() => increaseQuantity(item.id)}
        onDecrease={() => decreaseQuantity(item.id)}
      />
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <Button title="Go to Cart" onPress={() => navigation.navigate("Cart")} />
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 120,
        }}
      />

      {totalItems > 0 && (
        <CartBar
          totalItems={totalItems}
          totalPrice={totalPrice}
          onPress={() => navigation.navigate("Cart")}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
