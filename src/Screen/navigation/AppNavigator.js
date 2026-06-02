import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../LoginScreen";
import RegisterScreen from "../RegisterScreen";
import AdminLoginScreen from "../AdminLoginScreen";
import AdminDashboard from "../AdminDashboard";
import HomeScreen from "../HomeScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator(){
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{ headerShown: false}}
            >
                <Stack.Screen name="Login" component={LoginScreen}/>
                <Stack.Screen name="Register" component={RegisterScreen}/>
                <Stack.Screen name="AdminLogin" component={AdminLoginScreen}/>
                <Stack.Screen name="AdminDashboard" component={AdminDashboard}/>
                <Stack.Screen name="HomeScreen" component={HomeScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}