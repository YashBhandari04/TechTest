import { View, Text, StyleSheet, ScrollView } from "react-native";
import Header from "../Components/Header";
import SearchBar from "../Components/Searchbar";
import FilterChip from "../Components/Filterchip";
import LibraryCard from "../Components/Librarycard";

export default function Library() {
  return (
    <ScrollView style={styles.container}>

      <Header />

      <Text style={styles.title}>Library</Text>
      <Text style={styles.sub}>Doctor's approved audio episodes</Text>

      <SearchBar />

      <View style={styles.row}>
        <FilterChip label="Categories" />
        <FilterChip label="Symptoms" />
        <FilterChip label="Duration" />
      </View>

      <LibraryCard
        title="Body Systems"
        episodes="12 Episodes"
        updated="Updated 3 Jun"
        items={["❤️ How your heart works", "🫁 Breathing and the lungs"]}
        iconName="lungs"
        bg="#E1FFF4"
      />

      <LibraryCard
        title="Medical Conditions"
        episodes="27 Episodes"
        updated="Updated 1 Jun"
        items={["🔥 Managing high blood pressure", "😔 Understanding depression"]}
        iconName="medical-bag"
        bg="#FFE7CC"
      />

      <LibraryCard
        title="Diagnostics"
        episodes="12 Episodes"
        updated="Updated 29 May"
        items={["📊 Understanding your ECG", "🔬 What an MRI can tell you"]}
        iconName="magnify-scan"
        bg="#EFE7FF"
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    backgroundColor: "#EAF4FF", 
    padding: 20 
},

  title: { 
    fontSize: 26, 
    fontWeight: "700", 
    marginTop: 20 
},

  sub: { 
    color: "#666", 
    marginBottom: 12 
},

  row: { 
    flexDirection: "row", 
    marginTop: 12 
},

});
