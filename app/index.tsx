import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from "react-native";
import Header from "../Components/Header";
import CategoryCard from "../Components/Catagorycard"
import PlaylistCard from "../Components/Playlistcard"
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  return (
    <ScrollView style={styles.container}>

      <Header />

      <Text style={styles.title}>Understand medical{"\n"}conditions with</Text>
      <Text style={styles.subtitle}>doctor-approved audio</Text>

      <TouchableOpacity style={styles.browseBtn}>
        <Text style={styles.browseText}>Browse Library</Text>
      </TouchableOpacity>

      
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#999" />
        <TextInput
          placeholder="Search for symptom or condition..."
          style={{ marginLeft: 10, flex: 1 }}
        />
      </View>

      
      <Text style={styles.sectionTitle}>Browse by category</Text>

      <View style={styles.categoryRow}>
        <CategoryCard icon="lungs" bg="#E1FFF4" label="Body" />
        <CategoryCard icon="heart-pulse" bg="#FFE7E7" label="Symptoms" />
        <CategoryCard icon="pill" bg="#EFE7FF" label="Treatment" />
      </View>

      
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Doctor-curated playlists</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <PlaylistCard title="Chronic Pain" episodes="8 episodes" />
      <PlaylistCard title="Mindfulness for Sleep" episodes="8 episodes" />
      <PlaylistCard title="Health Heart Basics" episodes="12 episodes" />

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
    marginTop: 20, 
    lineHeight: 32 
  },

  subtitle: { 
    fontSize: 26, 
    fontWeight: "700", 
    color: "#007AFF" 
  },

  browseBtn: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginVertical: 20
  },

  browseText: { 
    color: "white", 
    fontWeight: "600"
   },

  searchBox: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 20,
    alignItems: "center",
  },

  categoryRow: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginTop: 10 
  },

  sectionTitle: { 
    fontSize: 18, 
    fontWeight: "700", 
    marginTop: 20 
  },

  sectionHeader: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginTop: 20 
  },

  seeAll: { 
    color: "#007AFF", 
    fontWeight: "600" 
  },
  
});
