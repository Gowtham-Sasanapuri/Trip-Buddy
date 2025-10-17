
import React from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';  
import Home from '../Pages/Home.jsx';
import BottomTabNavigator from "./bottomtab.jsx";
import Page from "../Pages/place.jsx";

const Stack = createNativeStackNavigator()

export default function Routes(){
    return (
        <Stack.Navigator initialRouteName="Tabs"
        screenOptions={{
            headerShown:false
        }}>
            <Stack.Screen name="Tabs" component={BottomTabNavigator}></Stack.Screen>
            <Stack.Screen name="Page" component={Page}></Stack.Screen>
        </Stack.Navigator>
    )
}