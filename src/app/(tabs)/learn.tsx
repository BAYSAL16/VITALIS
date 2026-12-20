import { useState } from "react";
import { ScrollView, View, Text, Pressable, StyleSheet } from "react-native";
import { Colors } from "../../constants/Colors";
import { ARTICLES, QUIZ_QUESTIONS } from "../../data/vitalisData";

export default function LearnScreen() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const correctCount = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.answerIndex).length;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.section}>Health Library</Text>
      {ARTICLES.map((art) => (
        <View key={art.id} style={styles.card}>
          <Text style={styles.tag}>{art.category}</Text>
          <Text style={styles.title}>{art.title}</Text>
          <Text style={styles.desc}>{art.summary}</Text>
          <Text style={styles.source}>Kaynak: {art.source}</Text>
        </View>
      ))}

      <Text style={styles.section}>Knowledge Test ({correctCount}/{QUIZ_QUESTIONS.length})</Text>
      {QUIZ_QUESTIONS.map((q) => (
        <View key={q.id} style={styles.card}>
          <Text style={styles.title}>{q.question}</Text>
          {q.options.map((opt, idx) => {
            const picked = answers[q.id] === idx;
            const isCorrect = idx === q.answerIndex;
            return (
              <Pressable
                key={idx}
                onPress={() => setAnswers((p) => ({ ...p, [q.id]: idx }))}
                accessibilityRole="button"
                accessibilityLabel={opt}
                style={[
                  styles.opt,
                  picked && { borderColor: isCorrect ? Colors.success : Colors.alert },
                ]}
              >
                <Text style={styles.optText}>{opt}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16, paddingBottom: 32 },
  section: { color: Colors.text, fontSize: 17, fontWeight: "700", marginBottom: 10, marginTop: 6 },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tag: { color: Colors.primary, fontSize: 12, fontWeight: "700", marginBottom: 4 },
  title: { color: Colors.text, fontSize: 15, fontWeight: "700", marginBottom: 6 },
  desc: { color: Colors.textMuted, fontSize: 13, lineHeight: 19 },
  source: { color: Colors.secondary, fontSize: 11, marginTop: 8 },
  opt: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 8,
    padding: 10,
    marginTop: 7,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  optText: { color: Colors.text, fontSize: 13 },
});
