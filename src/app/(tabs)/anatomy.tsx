import { ScrollView, View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/Colors";
import { ORGANS } from "../../data/vitalisData";

export default function AnatomyScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.viewer}>
        <Ionicons name="cube-outline" size={44} color={Colors.primary} />
        <Text style={styles.viewerTitle}>3D Görüntüleyici Altyapısı</Text>
        <Text style={styles.viewerText}>
          Web: React Three Fiber + Three.js · Mobil: Expo GL + Three.js (GLB modelleri)
        </Text>
      </View>

      <Text style={styles.section}>Organ Seç ve İncele</Text>
      {ORGANS.map((organ) => (
        <Pressable
          key={organ.id}
          onPress={() => router.push(`/organ/${organ.id}`)}
          accessibilityRole="button"
          accessibilityLabel={`${organ.name} organ detayını aç`}
          style={styles.card}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{organ.name}</Text>
            <Text style={styles.meta}>Model: {organ.model} · {organ.anatomyParts.length} alt yapı</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={Colors.primary} />
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16, paddingBottom: 32 },
  viewer: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.primary,
    marginBottom: 20,
  },
  viewerTitle: { color: Colors.text, fontSize: 18, fontWeight: "700", marginTop: 10 },
  viewerText: { color: Colors.textMuted, fontSize: 13, textAlign: "center", marginTop: 6 },
  section: { color: Colors.text, fontSize: 17, fontWeight: "700", marginBottom: 10 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  name: { color: Colors.text, fontSize: 16, fontWeight: "700" },
  meta: { color: Colors.textMuted, fontSize: 12, marginTop: 3 },
});
