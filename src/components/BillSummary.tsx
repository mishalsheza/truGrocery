import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { formatCurrency } from "../utils/formatCurrency";
interface BillSummaryProps {
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export default function BillSummary({
  subtotal,
  deliveryFee,
  total,
}: BillSummaryProps) {
  const isFreeDelivery = deliveryFee === 0;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Bill Details</Text>

      <View style={styles.row}>
        <Text>Subtotal</Text>
        <Text>{formatCurrency(subtotal, 1)}</Text>
      </View>

      <View style={styles.row}>
        <Text>Delivery Fee</Text>
        <View style={styles.deliveryValueContainer}>
          {isFreeDelivery ? (
            <>
              <Text style={[styles.deliveryText, styles.strikethrough]}>
                ₹30
              </Text>
              <Text style={styles.freeText}>Free</Text>
            </>
          ) : (
            <Text style={styles.deliveryText}>₹30</Text>
          )}
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.totalText}>Grand Total</Text>
        <Text style={styles.totalText}>{formatCurrency(total, 1)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    margin: 16,
    padding: 18,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },

  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
    alignItems: "center",
  },

  deliveryValueContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  deliveryText: {
    fontSize: 14,
    color: "#333",
  },

  strikethrough: {
    textDecorationLine: "line-through",
    color: "#888",
  },

  freeText: {
    fontSize: 14,
    color: "#2e7d32",
    fontWeight: "600",
  },

  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 14,
  },

  totalText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
