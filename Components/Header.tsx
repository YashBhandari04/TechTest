import { View, Text, StyleSheet, Image } from "react-native";


export default function Header() {
  return (
    <View style={styles.row}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
    <Image source={{uri: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQCCdrDeKsHXBLelWVOZ_ZlT6QsB2lhDCcHI8vkPl8b4PwdqJn0"}} style={styles.image}/>
        <Text style={styles.text}> HealthCast</Text>
      </View>
      <Image source={{uri:'https://xsgames.co/randomusers/assets/avatars/male/63.jpg'}}style={styles.avatar}/>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center"
 },

  text: { 
    fontSize: 20, 
    fontWeight: "600"
 },

  avatar:{
    width:40,
    height:40,
    borderRadius:20,
  },

  image:{
    width:30,
    height:30,
    borderRadius:20

  }

});
