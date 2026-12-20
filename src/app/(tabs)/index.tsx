import { ScrollView, View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../../constants/Colors";
import ModuleCard from "../../components/ModuleCard";

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.brand}>VITALIS CORE</Text>
        <Text style={styles.heading}>Dark Medical Lab</Text>
        <Text style={styles.desc}>
          Web, iOS ve Android üzerinde ortak veri altyapısıyla çalışan 3D anatomi keşfi,
          vücut haritası ve etkileşimli sağlık eğitimi platformu.
        </Text>
      </View>

      <Text style={styles.section}>Ana Modüller</Text>
      <View style={styles.grid}>
        <ModuleCard title="Anatomy 3D" subtitle="Organ ve katman keşfi" icon="cube-outline" onPress={() => router.push("/anatomy")} />
        <ModuleCard title="Body Map" subtitle="Ağrı konumu seçimi" icon="body-outline" onPress={() => router.push("/body-map")} />
        <ModuleCard title="Systems" subtitle="Vücut sistemleri atlası" icon="git-network-outline" onPress={() => router.push("/systems")} />
        <ModuleCard title="Organ Lab" subtitle="Kalp atışı & solunum" icon="pulse-outline" onPress={() => router.push("/organ/heart")} />
        <ModuleCard title="Health Library" subtitle="Kaynaklı sağlık bilgisi" icon="book-outline" onPress={() => router.push("/learn")} />
        <ModuleCard title="Knowledge Test" subtitle="Anatomi testleri" icon="help-circle-outline" onPress={() => router.push("/learn")} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16, paddingBottom: 32 },
  hero: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 20,
  },
  brand: { color: Colors.primary, fontSize: 12, fontWeight: "800", letterSpacing: 2, marginBottom: 6 },
  heading: { color: Colors.text, fontSize: 26, fontWeight: "800", marginBottom: 8 },
  desc: { color: Colors.textMuted, fontSize: 14, lineHeight: 20 },
  section: { color: Colors.text, fontSize: 17, fontWeight: "700", marginBottom: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
});
