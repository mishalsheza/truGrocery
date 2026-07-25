import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Product } from "../types/product";
import { formatCurrency } from "../utils/formatCurrency";

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function ProductCard({
  product,
  quantity,
  onAdd,
  onIncrease,
  onDecrease,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.title}>{product.title}</Text>

        <Text
          style={styles.description}
          numberOfLines={2}
        >
          {product.description}
        </Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>
  {formatCurrency(product.price)}
</Text>

          {quantity === 0 ? (
            <TouchableOpacity
              style={styles.button}
              onPress={onAdd}
            >
              <Text style={styles.buttonText}>Add</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.stepper}>
              <TouchableOpacity
                style={styles.stepButton}
                onPress={onDecrease}
              >
                <Text style={styles.stepText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.quantity}>
                {quantity}
              </Text>

              <TouchableOpacity
                style={styles.stepButton}
                onPress={onIncrease}
              >
                <Text style={styles.stepText}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,

    elevation: 3,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginRight: 14,
  },

  info: {
    flex: 1,
    justifyContent: "space-between",
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
  },

  description: {
    color: "#666",
    marginTop: 6,
    fontSize: 14,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
  },

  price: {
    fontSize: 20,
    color: "#2E7D32",
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#2E7D32",
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },

  stepper: {
    flexDirection: "row",
    alignItems: "center",
  },

  stepButton: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
  },

  stepText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  quantity: {
    width: 40,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});