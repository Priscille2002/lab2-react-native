import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const AuthForm = () => {
  // This part of the code keep track of the email typed by the user
  const [email, setEmail] = useState('');

  // This oart of the code keep track of the password typed by the user
  const [password, setPassword] = useState('');

  // This is like a toggle to see it the user is in sign up or login 
  const [isloging, setisloging] = useState(true);

  // This function runs when the user presses the button
  const handleSubmit = () => {
    if (isloging) {
      console.log('Trying to log in with:', email, password);
    } else {
      console.log('Trying to sign up with:', email, password);
    }
  };

  return (
    <View style={styles.container}>
      {/* Big title at the top that switches between Login / Sign Up */}
      <Text style={styles.title}>{isloging ? 'Login' : 'Create Account'}</Text>

      {/* Email input field */}
      <TextInput
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />

      {/* Password input field */}
      <TextInput
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      { }
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>
          {isloging ? "Login" : "Sign Up"}
        </Text>
      </TouchableOpacity>

      {/* Switch between Login and Sign Up */}
      <TouchableOpacity onPress={() => setisloging(!isloging)}>
        <Text style={styles.switchText}>
          {isloging
            ? "Don't have an account? Sign Up"
            : "Already have an account? Login"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  // Main screen container
  container: {
    flex: 1,
    justifyContent: 'center', 
    padding: 20,
    backgroundColor: '#fff',
  },
  // For the title "sign up"
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#E75480', 
  },
  
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
 
  button: {
    backgroundColor: '#E75480', 
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  
  buttonText: {
    color: '#fff', 
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  switchText: {
    marginTop: 15,
    color: '#E75480',
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default AuthForm;
