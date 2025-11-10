import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";

export default function LibraryCard({ title, episodes, updated, items, iconName, bg }) {
  return (
    <View style={styles.card}>

      
      <View style={[styles.iconBox, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={iconName} size={40} color="#333" />
      </View>

      
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.title}>{title}</Text>

        <View style={styles.row}>
          <Ionicons name="albums-outline" size={16} color="#555" />
          <Text style={styles.meta}>{episodes}</Text>

          <Ionicons name="time-outline" size={16} color="#555" style={{ marginLeft: 10 }} />
          <Text style={styles.meta}>{updated}</Text>
        </View>

        
        <Text style={styles.item}>{items[0]}</Text>
        <Text style={styles.item}>{items[1]}</Text>

        <Text style={styles.more}>+ more</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 18,
    flexDirection: "row",
    marginTop: 14,
  },

  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  title: { 
    fontSize: 18, 
    fontWeight: "700" 
},

  row: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  meta: { marginLeft: 4, fontSize: 13, color: "#555" },
  item: { marginTop: 4, fontSize: 14 },
  more: { marginTop: 4, color: "#007AFF", fontWeight: "600" },
});
