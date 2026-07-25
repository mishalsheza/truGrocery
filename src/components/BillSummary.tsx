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
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Bill Details</Text>

      <View style={styles.row}>
        <Text>Subtotal</Text>
        <Text>{formatCurrency(subtotal)}</Text>
      </View>

      <View style={styles.row}>
        <Text>Delivery Fee</Text>
        <Text>
 {deliveryFee === 0
    ? "FREE"
    : formatCurrency(deliveryFee)}          
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.totalText}>Grand Total</Text>
       <Text style={styles.totalText}>
  {formatCurrency(total)}
</Text>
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