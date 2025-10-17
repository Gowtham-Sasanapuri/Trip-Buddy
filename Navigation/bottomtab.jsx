
import React from "react";
import { View, Image,Text} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "../Pages/Home.jsx";
import Bookmarks from "../Pages/bookmarks.jsx";
import styles from "../styles/styles.jsx";



const Tab = createBottomTabNavigator()

export default function BottomTabNavigator() {
    return (
        <Tab.Navigator initialRouteName="Home"
            screenOptions={{
                headerShown: false,
                tabBarLabelStyle: {
                    fontSize: 16,
                    color: "#d02020ff"
                },

            }}>
            <Tab.Screen name="Home" component={Home}
                options={{
                    tabBarIcon: ({ focused, color, size }) => (
                        <Image
                            source={require("../images/placesimages/home.png")}
                            style={{
                                height: 25,
                                width: 25,
                                tintColor: focused ? "#c13d1cff" : "#494848ff"
                            }}
                        ></Image>
                    ),
                    tabBarLabel: ({ focused }) => (
                        <Text
                            style={{
                                fontSize: 16,
                                color: focused ? "#c13d1cff" : "#494848ff",
                                fontWeight: focused ? "700" : "500",
                            }}
                        >Home</Text>
                    )
                }}></Tab.Screen>
            <Tab.Screen name="Bookmarks" component={Bookmarks}
                options={{
                    tabBarIcon: ({ focused, color, size }) => (
                        <Image
                            source={require("../images/placesimages/bookmark.png")}
                            style={{
                                height: 25,
                                width: 25,
                                tintColor: focused ? "#c13d1cff" : "#494848ff"
                            }}
                        ></Image>
                    ),
                    tabBarLabel: ({ focused }) => (
                        <Text
                            style={{
                                fontSize: 16,
                                color: focused ? "#c13d1cff" : "#494848ff",
                                fontWeight: focused ? "700" : "500",
                            }}
                        >Bookmarks</Text>
                    )
                }}></Tab.Screen>
        </Tab.Navigator>
    )
}