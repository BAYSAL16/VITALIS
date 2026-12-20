import { ScrollView, View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../../constants/Colors";
import { BODY_SYSTEMS, ORGANS } from "../../data/vitalisData";

export default function SystemsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.section}>Vücut Sistemleri Atlası</Text>
      {BODY_SYSTEMS.map((sys) => (
        <View key={sys.id} style={styles.card}>
          <Text style={styles.name}>{sys.name}</Text>
          <Text style={styles.desc}>{sys.description}</Text>
          <View style={styles.organRow}>
            {sys.organIds.map((oid) => {
              const organ = ORGANS.find((o) => o.id === oid);
              if (!organ) return null;
              return (
                <Pressable
                  key={oid}
                  onPress={() => router.push(`/organ/${oid}`)}
                  accessibilityRole="button"
                  accessibilityLabel={`${organ.name} organına git`}
                  style={styles.chip}
                >
                  <Text style={styles.chipText}>{organ.name} →</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16, paddingBottom: 32 },
  section: { color: Colors.text, fontSize: 17, fontWeight: "700", marginBottom: 12 },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  name: { color: Colors.secondary, fontSize: 16, fontWeight: "700", marginBottom: 6 },
  desc: { color: Colors.textMuted, fontSize: 13, lineHeight: 19, marginBottom: 12 },
  organRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    backgroundColor: "rgba(34, 199, 216, 0.14)",
    borderColor: Colors.primary,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: { color: Colors.primary, fontSize: 13, fontWeight: "700" },
});
