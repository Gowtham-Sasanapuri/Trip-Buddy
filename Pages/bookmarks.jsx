
import React, { useCallback, useEffect, useState } from "react";
import {
    Image,
    ImageBackground,
    Text,
    View,
    FlatList,
    ScrollView,
    Pressable
} from "react-native";
import styles from "../styles/styles.jsx";
import { bookmark } from "../components/bookmark.jsx";
import BaliImg from "../images/placesimages/5672205.jpg";
import ParisImg from "../images/placesimages/1721374.jpg";
import TokyoImg from "../images/placesimages/e9ac4f2ce04f4fcc5f35283349411e75.jpg";
import NewYorkImg from "../images/placesimages/wp6895222.jpg";
import DubaiImg from "../images/placesimages/R.jpg";
import placesData from "../json files/places.json";
import { useNavigation,useFocusEffect } from "@react-navigation/native";

export default function Bookmarks() {

    let [places, setPlaces] = useState([])
    let navigation = useNavigation()
    const images = {
        "Bali": BaliImg,
        "Paris": ParisImg,
        "Tokyo": TokyoImg,
        "New York": NewYorkImg,
        "Dubai": DubaiImg
    };

    useFocusEffect(
    useCallback(() => {
        let liked = JSON.parse(bookmark.getString("liked")) || [];
        setPlaces(liked);
    }, [])
);

    

    let moveInto = (image,placeName) => {
        navigation.navigate("Page",{
            ImageSource : image,
            Name : placeName
        })
    }

    return (
        <ScrollView style={styles.HomeContainer}
            contentContainerStyle={{ flexGrow: 1 }}>
            <View style={styles.CoverContainer}>
                <ImageBackground
                    source={require("../images/placesimages/Gemini_Generated_Image_ehby6yehby6yehby.png")}
                    style={styles.coverImage}
                    resizeMode="cover">
                    <Text style={styles.coverText}>Your Bookmarks</Text>
                    <Text style={[styles.coverText, { marginTop: -100, color: "#ffffffff", fontSize: 30 }]}>{places.length} saved destination</Text>
                </ImageBackground>
            </View>
            <View style={styles.placesContainer}>
                {places.map((item, index) => (

                    <Pressable
                        onPress={() => moveInto(images[item.placeName],item.placeName)}
                        key={index} style={styles.content}>
                        <View style={styles.ImageContainer}>
                            <ImageBackground
                                source={images[item.placeName]}
                                style={styles.placeImages}
                            >
                                <Text style={styles.placename}>{item.placeName}</Text>
                                <View style={styles.countryContainer}>
                                    <Image
                                        source={require("../images/arrows.png")}>
                                    </Image>
                                    <Text style={styles.country}>{item.country}</Text>
                                </View>
                            </ImageBackground>
                        </View>
                        <Text style={styles.description}>{item.description}</Text>
                    </Pressable>
                ))}
            </View>
        </ScrollView>
    )
}