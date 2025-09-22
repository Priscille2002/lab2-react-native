import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function Exercise4() {
  const fruits = [
    "Apple",
    "Banana",
    "Cherry",
    "Date",
    "Elderberry",
    "Fig",
    "Grape",
  ];

  return (
    <ScrollView style={styles.scrollContainer}>
      {fruits.map((fruit, index) => (
        <Text
          key={index}
          style={[
            styles.item,
            { backgroundColor: index % 2 === 0 ? "#e0f7fa" : "#ffe0b2" },
          ]}
        >
          {fruit}
        </Text>
      ))}

      {fruits.length > 5 && <Text style={styles.endText}>End of List</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    margin: 20,
  },
  item: {
    padding: 15,
    fontSize: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  endText: {
    textAlign: "center",
    fontSize: 16,
    padding: 15,
    fontWeight: "bold",
  },
});
