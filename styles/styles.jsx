
import React from "react";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    HomeContainer: {
        flex: 1,
        // borderWidth:6,
        backgroundColor: "#f9fafb"
    },
    Header: {
        flexDirection: "row",
        // borderWidth : 2,
        alignItems: "center",
        paddingLeft: "4%",
        height: 60,
        backgroundColor: "#fff"
    },
    logo: {
        height: 35,
        width: 35
    },
    appName: {
        fontSize: 40,
        fontWeight: 600,
        marginLeft: "4%",
        color: "#cb1111d7",
        fontFamily: "sans-serif-condensed"
    },
    coverImage: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        // borderWidth : 3,

    },
    coverText: {
        color: "#fff",
        fontSize: 50,
        fontFamily: "sans-serif-condensed",
        marginBottom: 100
    },
    compass: {
        height: 100,
        width: 100,
        marginBottom: 30
    },
    CoverContainer: {
        height: 500,
        // borderWidth : 10,
        // justifyContent: "center",
        // alignItems : "center"
    },
    listheader: {
        fontSize: 38,
        fontWeight: 800,
        color: "#cb1111d7"
    },
    listheaderContainer: {
        paddingLeft: "3%",
        marginTop: "2%"
    },
    subheader: {
        fontSize: 16
    },
    placeImages: {
        borderRadius: 25,
        paddingLeft: 30,
        paddingBottom: 20,
        justifyContent: "flex-end",
        // borderWidth : 5,
        flex: 1
    },
    ImageContainer: {
        height: "80%",
        // borderWidth : 5,
    },
    content: {
        borderWidth: 0.5,
        marginTop: 20,
        width: "95%",
        // alignItems:"center",
        justifyContent: "center",
        borderRadius: 25,
        overflow: "hidden",
        height: 380,
        borderColor: "#010101d7"

    },
    placesContainer: {
        alignItems: "center",
        paddingBottom: 30
    },
    countryContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    country: {
        color: "#fff",
        fontSize: 20
    },
    placename: {
        color: "#fff",
        fontSize: 40
    },
    description: {
        height: "20%",
        paddingLeft: 10,
        fontSize: 20,
        fontFamily: "sans-serif-condensed",
        color: "#757576ff",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 10
    },
    placePageBackground: {
        height: 500
    },
    pageNavigator: {
        height: 65,
        width: "100%",
        // borderWidth: 3,
        // borderColor: "#fff",
        marginTop: 25,
        // alignItems:"center",
        justifyContent: "center",
        paddingLeft : "3%"
    },
    goback: {
        // flex: 1,
        height: 45,
        width: 45,
        borderWidth: 0.5,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        backgroundColor: "#fff",
        marginLeft: "2%",
        borderRadius: "50%"
    },
    backImage: {
        height: "50%",
        // borderWidth : 2,
        width: "50%",
        alignItems: "center",
        justifyContent: "center"
    },
    aboutHeader : {
        flexDirection : "row",
        // borderWidth : 3,
        alignItems : "center",
        paddingLeft : "7%"
    },
    aboutSection : {
        borderWidth : 0.3,
        height : 250,
        marginTop : "5%",
        marginBottom : "5%",
        width : "95%",
        marginLeft : "2.5%",
        borderRadius : 25,
        backgroundColor : "#ffffffff"
    },
    aboutContainer : {
        // borderWidth : 3,
        flex : 1,
        marginTop : "2%",
        padding : "3%",
        alignItems: "center",
        justifyContent : "center"
    },
    Highlights : {
        borderWidth : 0.3,
        height : 450,
        // marginTop : "5%",
        marginBottom : "5%",
        width : "95%",
        marginLeft : "2.5%",
        borderRadius : 25,
        backgroundColor : "#ffffffff"
    },
    highlights : {
        fontSize : 18,
        borderWidth : 0.3,
        backgroundColor:"#e50f0f1b",
        // height : "35%",
        width : "83%",
        padding : 10,
        borderRadius : 10,
        marginLeft : "10%",
        color : "#dc1f1fff"
    },
    Bookmark : {
        height : 70,
        borderWidth : 0.5,
        width : "95%",
        marginLeft : "2.5%",
        borderRadius : 20,
        marginBottom : 25,
        backgroundColor : "#c84343ff",
        alignItems : "center",
        justifyContent : "center",
        flexDirection : "row"
    },
    BookmarkText : {
        color : "#fff",
        marginLeft : "2%",
        fontSize : 20,
        fontWeight: 600
    }
})

export default styles