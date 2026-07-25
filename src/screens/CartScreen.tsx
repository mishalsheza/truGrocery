import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import BillSummary from "../components/BillSummary";

export default function CartScreen() {
  const { cart, increaseQuantity, decreaseQuantity, totalPrice } = useCart();

  const subtotalInRupees = totalPrice * 83;
  const deliveryFee = subtotalInRupees >= 500 ? 0 : 30;
  const grandTotal = subtotalInRupees + deliveryFee;

  if (cart.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Your cart is empty.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            quantity={item.quantity}
            onAdd={() => {}}
            onIncrease={() => increaseQuantity(item.id)}
            onDecrease={() => decreaseQuantity(item.id)}
          />
        )}
        contentContainerStyle={{
          padding: 16,
        }}
        ListFooterComponent={
          <BillSummary
            subtotal={subtotalInRupees}
            deliveryFee={deliveryFee}
            total={grandTotal}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
