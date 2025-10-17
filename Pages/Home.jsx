
import React, { useEffect, useState } from "react";
import styles from "../styles/styles.jsx";
import {
    Image,
    ImageBackground,
    Text,
    View,
    FlatList,
    ScrollView,
    Pressable
} from "react-native";
import BaliImg from "../images/placesimages/5672205.jpg";
import ParisImg from "../images/placesimages/1721374.jpg";
import TokyoImg from "../images/placesimages/e9ac4f2ce04f4fcc5f35283349411e75.jpg";
import NewYorkImg from "../images/placesimages/wp6895222.jpg";
import DubaiImg from "../images/placesimages/R.jpg";
import placesData from "../json files/places.json";
import { useNavigation } from "@react-navigation/native";


export default function Home() {
    let navigation = useNavigation()
    let [places, setplaces] = useState([])
    const images = {
        "Bali": BaliImg,
        "Paris": ParisImg,
        "Tokyo": TokyoImg,
        "New York": NewYorkImg,
        "Dubai": DubaiImg
    };

    useEffect(() => {
        setplaces(placesData)
    }, [])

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
                    source={require("../images/tourist-traveler-mountains-sunset-sun-hdpa2mrik3enh192.jpg")}
                    style={styles.coverImage}
                    resizeMode="cover">
                    <Image
                        style={styles.compass}
                        source={require("../images/compass.png")}
                    ></Image>
                    <Text style={styles.coverText}>Explore the World</Text>
                </ImageBackground>
            </View>
            <View style={styles.listheaderContainer}>
                <Text style={styles.listheader}>Popular Destinations</Text>
                <Text style={styles.subheader}>Hand-picked places for your next adventure</Text>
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