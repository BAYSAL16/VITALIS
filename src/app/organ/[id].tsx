import { ScrollView, View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { Colors } from "../../constants/Colors";
import { ORGANS, BODY_SYSTEMS } from "../../data/vitalisData";

export default function OrganDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const organ = ORGANS.find((o) => o.id === id);

  if (!organ) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Organ bulunamadı.</Text>
      </View>
    );
  }

  const system = BODY_SYSTEMS.find((s) => s.id === organ.system);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: organ.name }} />

      <View style={styles.card}>
        <Text style={styles.tag}>{system?.name || organ.system}</Text>
        <Text style={styles.title}>{organ.name}</Text>
        <Text style={styles.desc}>{organ.description}</Text>
      </View>

      <View style={styles.labCard}>
        <Text style={styles.labTitle}>Organ Lab</Text>
        <Text style={styles.labText}>{organ.animationLabel}</Text>
        <Text style={styles.meta}>3D Model Kaynağı: {organ.model}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Anatomik Alt Yapılar</Text>
        {organ.anatomyParts.map((part) => (
          <Text key={part} style={styles.part}>• {part}</Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16, paddingBottom: 32 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: Colors.background },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  labCard: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  tag: { color: Colors.primary, fontSize: 12, fontWeight: "700", marginBottom: 4 },
  title: { color: Colors.text, fontSize: 24, fontWeight: "800", marginBottom: 8 },
  subtitle: { color: Colors.text, fontSize: 16, fontWeight: "700", marginBottom: 8 },
  desc: { color: Colors.textMuted, fontSize: 14, lineHeight: 21 },
  labTitle: { color: Colors.success, fontSize: 15, fontWeight: "700", marginBottom: 4 },
  labText: { color: Colors.text, fontSize: 14, marginBottom: 4 },
  meta: { color: Colors.textMuted, fontSize: 12 },
  part: { color: Colors.textMuted, fontSize: 14, marginBottom: 4 },
});
