
import React from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Text, Image } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import Routes from "./Navigation/navigation.jsx";
import styles from './styles/styles.jsx';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={"dark-content"}
      ></StatusBar>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.Header}>
          <Image
            source={require("./images/travel.png")}
            style={styles.logo}></Image>
          <Text style={styles.appName}>Trip Buddy</Text>
        </View>
        <NavigationContainer>
          <Routes></Routes>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  )

};

export default App;
