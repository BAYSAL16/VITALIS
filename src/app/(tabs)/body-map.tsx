import { useState } from "react";
import { ScrollView, View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../../constants/Colors";
import { BODY_REGIONS, BodyRegion } from "../../data/vitalisData";

export default function BodyMapScreen() {
  const router = useRouter();
  const [side, setSide] = useState<"front" | "back">("front");
  const [selected, setSelected] = useState<BodyRegion | null>(BODY_REGIONS[1]);

  const regions = BODY_REGIONS.filter((r) => r.side === side);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.notice}>
        <Text style={styles.noticeText}>
          Bilgilendirme Notu: VITALIS tanı koymaz ve tedavi önermez. Acil belirtilerde 112 ile iletişime geçin.
        </Text>
      </View>

      <View style={styles.toggleRow}>
        <Pressable
          onPress={() => setSide("front")}
          accessibilityRole="button"
          accessibilityLabel="Ön görünüm"
          style={[styles.toggleBtn, side === "front" && styles.toggleActive]}
        >
          <Text style={styles.toggleText}>Ön Görünüm</Text>
        </Pressable>
        <Pressable
          onPress={() => setSide("back")}
          accessibilityRole="button"
          accessibilityLabel="Arka görünüm"
          style={[styles.toggleBtn, side === "back" && styles.toggleActive]}
        >
          <Text style={styles.toggleText}>Arka Görünüm</Text>
        </Pressable>
      </View>

      <Text style={styles.section}>Bölge Seçiniz</Text>
      {regions.map((reg) => (
        <Pressable
          key={reg.id}
          onPress={() => setSelected(reg)}
          accessibilityRole="button"
          accessibilityLabel={`${reg.name} bölgesini seç`}
          style={[styles.regionBtn, selected?.id === reg.id && styles.regionSelected]}
        >
          <Text style={styles.regionText}>{reg.name}</Text>
        </Pressable>
      ))}

      {selected && (
        <View style={[styles.resultCard, selected.redFlag && { borderColor: Colors.alert }]}>
          <Text style={styles.resultTitle}>{selected.name} — Olası Eğitim Bilgileri</Text>
          {selected.redFlag && (
            <Text style={styles.alertText}>
              ⚠ Güvenlik Uyarısı: Şiddetli göğüs baskısı veya nefes darlığı acil değerlendirme gerektirir.
            </Text>
          )}
          {selected.possibleCauses.map((c, idx) => (
            <Text key={idx} style={styles.bullet}>• {c}</Text>
          ))}
          {selected.relatedOrganId && (
            <Pressable
              onPress={() => router.push(`/organ/${selected.relatedOrganId}`)}
              accessibilityRole="button"
              accessibilityLabel="İlgili organ detayına git"
              style={styles.linkBtn}
            >
              <Text style={styles.linkText}>İlgili Organı İncele →</Text>
            </Pressable>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16, paddingBottom: 32 },
  notice: {
    backgroundColor: "rgba(245, 184, 75, 0.14)",
    borderWidth: 1,
    borderColor: Colors.warning,
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  noticeText: { color: Colors.warning, fontSize: 12, lineHeight: 18, fontWeight: "600" },
  toggleRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  toggleBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
  },
  toggleActive: { backgroundColor: Colors.surfaceAlt, borderColor: Colors.primary },
  toggleText: { color: Colors.text, fontWeight: "700", fontSize: 14 },
  section: { color: Colors.text, fontSize: 16, fontWeight: "700", marginBottom: 10 },
  regionBtn: {
    backgroundColor: Colors.surface,
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
  },
  regionSelected: { borderColor: Colors.primary, backgroundColor: Colors.surfaceAlt },
  regionText: { color: Colors.text, fontSize: 15, fontWeight: "600" },
  resultCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  resultTitle: { color: Colors.text, fontSize: 16, fontWeight: "700", marginBottom: 8 },
  alertText: { color: Colors.alert, fontSize: 13, fontWeight: "700", marginBottom: 8 },
  bullet: { color: Colors.textMuted, fontSize: 13, lineHeight: 20, marginBottom: 4 },
  linkBtn: { marginTop: 12, backgroundColor: Colors.primary, paddingVertical: 10, borderRadius: 8, alignItems: "center" },
  linkText: { color: "#0B111B", fontWeight: "800", fontSize: 14 },
});
