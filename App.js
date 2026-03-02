import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "./components/Login";
import userui from "./components/userui";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={Login} 
          options={{ title: "Van Sales Login" }}
        />
        <Stack.Screen 
          name="UserUI" 
          component={userui} 
          options={{ title: "Journey Plans" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}