import  { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { ref, get } from "firebase/database";
import { db } from "../firebase";

export default function Login({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please enter username and password");
      return;
    }
    try {
      const usersRef = ref(db, "users");
      const snapshot = await get(usersRef);
      if (snapshot.exists()) {
        const users = snapshot.val();
        const userFound = Object.values(users).find(
          (user) => user.username === username && user.password === password);
        if (userFound) {
          navigation.navigate("UserUI", { username });
        } else {
          Alert.alert("Login Failed", "Invalid username or password");
        }
      } else {
        Alert.alert("Error", "No users found in database");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Something went wrong");
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Van Sales Login</Text>
<TextInput
        placeholder="Username" value={username} onChangeText={setUsername} style={styles.input}/>
<TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input}/>
<Button title="Login" onPress={handleLogin} />
</View>  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "white",
},
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: "white",
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
},
});