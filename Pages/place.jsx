
import React, { useEffect, useRef, useState } from "react";
import { Pressable, Text, View, Image, ImageBackground, ScrollView,TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "../styles/styles.jsx";
import placesData from "../json files/places.json"
import { bookmark } from "../components/bookmark.jsx";

export default function Page({ route }) {
    let { ImageSource: image, Name } = route.params;
    const navigation = useNavigation();
    let [placeDetails, setPlaceDetails] = useState(null)
    let [Bookmark,setBookmark] = useState(false)

    useEffect(() => {
        let place = placesData.find(ele => ele.placeName === Name)
        if (place) {
            setPlaceDetails(place)
        }
    }, [])

    useEffect(() => {
        let exist = bookmark.getString("liked")
        let liked = exist ? JSON.parse(exist) : []
        console.log(liked);
        
        if(liked.some(ele => ele.placeName === Name)){
            setBookmark(true)
        }
    },[Name])

    let addToBookmark = () => {
        let exist = bookmark.getString("liked")
        let liked = exist ? JSON.parse(exist) : []

        if(Bookmark) { 
            liked = liked.filter(ele => ele.placeName !== Name)
            setBookmark(false)
            console.log("removed");
        }else{
            liked.push(placeDetails)
            setBookmark(true)
            console.log("added");
            
        }
        bookmark.set("liked",JSON.stringify(liked))
    }


    return (
        <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
        >
            <View style={styles.CoverContainer}>
                <ImageBackground
                    source={image}
                    style={styles.placePageBackground}
                    resizeMode="cover">
                    <View style={styles.pageNavigator}>
                        <Pressable style={styles.goback}
                            onPress={() => navigation.goBack()}>
                            <Image
                                source={require("../images/placesimages/reply.png")}
                                style={styles.backImage}></Image>
                        </Pressable>
                    </View>
                    <View style={{
                        position: "relative",
                        bottom: "-55%",
                        // borderWidth : 5,
                        paddingLeft: "3%"
                    }}>
                        <Text style={[styles.placename]}>{placeDetails?.placeName}</Text>
                        <View style={styles.countryContainer}>
                            <Image
                                source={require("../images/placesimages/arrows.png")}>
                            </Image>
                            <Text style={[styles.country, { fontSize: 25 }]}>{placeDetails?.country}</Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
            <View style={styles.aboutSection}>
                <View style={styles.aboutHeader}>
                    <Image
                        source={require("../images/placesimages/star-512_icon-icons.com_76428.png")}></Image>
                    <Text style={{ fontSize: 35, marginLeft: 15, color: "#c22a2aff", fontWeight: 600 }}>About</Text>
                </View>
                <View style={styles.aboutContainer}>
                    <Text style={{ fontSize: 20, color: "#8b5555ff" }}>{placeDetails?.about}</Text>
                </View>
            </View>
            <View style={styles.Highlights}>
                <View>
                    <Text style={{ fontSize: 32,
                        marginLeft: 15, 
                        color: "#c22a2aff", 
                        fontWeight: 600,
                        marginTop : 10}}>HighLights</Text>
                </View>
                <View style={{borderWidth:0,flex:1,justifyContent:"space-evenly"}}>
                    {placeDetails?.highlights.map((ele,ind) => (
                        <View key={ind}>
                            <Text style ={styles.highlights}>{ele}</Text>
                        </View>
                    ))}
                </View>
            </View>
            <View style = {[styles.aboutSection,{
                height : 150,
                marginTop : 0
            }]}>
                <View style={styles.aboutHeader}>
                    <Image
                        source={require("../images/placesimages/calendar.png")}
                        style = {{marginTop : 12}}></Image>
                    <Text style={{ fontSize: 30, 
                        marginLeft: 15, 
                        color: "#c22a2aff", 
                        fontWeight: 600,
                        marginTop : 10}}>Best Time to Visit</Text>
                </View>
                <View style={[styles.aboutContainer,{
                    padding : 20,
                    // borderWidth : 3
                }]}>
                    <Text style={{ fontSize: 20, color: "#8b5555ff" }}>{placeDetails?.bestTimeToVisit}</Text>
                </View>
            </View>
            <View>
                <TouchableOpacity style = {styles.Bookmark}
                onPress={() => addToBookmark()}>
                    <Image
                    source={require("../images/placesimages/bookmark.png")}></Image>
                    <Text style = {styles.BookmarkText}>
                    {Bookmark ? "Remove from Bookmark" : "Add to Bookmark"}</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>


    )
}