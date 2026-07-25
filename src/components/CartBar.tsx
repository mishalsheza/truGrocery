import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { formatCurrency } from "../utils/formatCurrency";

interface CartBarProps {
  totalItems: number;
  totalPrice: number;
  onPress: () => void;
}

export default function CartBar({
  totalItems,
  totalPrice,
  onPress,
}: CartBarProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View>
        <Text style={styles.items}>
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </Text>

        <Text style={styles.price}>
  {formatCurrency(totalPrice)}
</Text>
      </View>

      <Text style={styles.viewCart}>
        View Cart →
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 20,
    left: 16,
    right: 16,

    backgroundColor: "#2E7D32",

    padding: 16,

    borderRadius: 12,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    elevation: 8,
  },

  items: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  price: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  viewCart: {
    color: "white",
    fontWeight: "bold",
    fontSize: 17,
  },
});