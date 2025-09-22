import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function Exercise2() {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Image
          source={require('./my_picture.jpg')} // Adjust the path as needed
          style={styles.profileImage}
        />
        <Text style={styles.nameText}>Priscille Bakam</Text>
        <Text style={styles.bioText}>SoftwareDeveloper</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileCard: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    width: 200,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  nameText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  bioText: {
    fontSize: 14,
    color: '#666',
  },
});
