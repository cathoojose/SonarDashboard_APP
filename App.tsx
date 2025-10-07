import React, { useMemo, useEffect } from "react"; // AJOUT: useEffect
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
  ColorValue,
  useColorScheme, 
} from "react-native";

type CardItem = {
  title: string;
  value: string;
  subtitle: string;
};

const CARD_DATA: CardItem[] = [
  { title: "Security", value: "0", subtitle: "Open issues" },
  { title: "Reliability", value: "0", subtitle: "Open issues" },
  { title: "Maintainability", value: "1", subtitle: "Open issues" },
  { title: "Accepted issues", value: "0", subtitle: "Valid issues not fixed" },
  { title: "Coverage", value: "97.1%", subtitle: "On 552 lines to cover" },
  { title: "Duplications", value: "0.0%", subtitle: "On 27 lines" },
];

type Theme = {
  background: ColorValue;
  panel: ColorValue;
  card: ColorValue;
  textPrimary: ColorValue;
  textSecondary: ColorValue;
  accent: ColorValue;
  glow: string;
};

export default function App() {
  const dimensions = useWindowDimensions();
  const isLandscape = dimensions.width > dimensions.height;

  const colorScheme = useColorScheme(); // "light" ou "dark"

  useEffect(() => {
  }, [dimensions]);

  const theme: Theme = useMemo(
    () =>
      colorScheme === "dark"
        ? {
            background: "#170028",
            panel: "#2a0533",
            card: "#ffffff",
            textPrimary: "#ffffff",
            textSecondary: "#d7cfe0",
            accent: "#f7666e",
            glow: "rgba(247,102,110,0.12)",
          }
        : {
            background: "#ffffff",
            panel: "#f2f2f6",
            card: "#ffffff",
            textPrimary: "#111827",
            textSecondary: "#6b7280",
            accent: "#f7666e",
            glow: "rgba(247,102,110,0.04)",
          },
    [colorScheme] 
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.background }]}>
        <View style={styles.headerInner}>
          <View style={styles.logoRow}>
            <View style={[styles.logoCircle, { backgroundColor: theme.panel }]}>
            </View>
            <Text style={[styles.logoText, { color: theme.textPrimary }]}>
              Sonar
            </Text>
          </View>
        </View>
      </View>

      {/* Main Content */}
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { backgroundColor: theme.background },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={
            isLandscape
              ? [styles.row, { paddingHorizontal: 18 }]
              : [styles.column, { paddingHorizontal: 18 }]
          }
        >
          <View
            style={
              isLandscape
                ? [styles.leftPaneLandscape, { backgroundColor: theme.card }]
                : [styles.leftPanePortrait, { backgroundColor: theme.card }]
            }
          >
            <View style={styles.placeholderCenter}>
              <Text
                style={[styles.placeholderText, { color: theme.textSecondary }]}
              >
                
              </Text>
            </View>
          </View>

          {/* Right Dashboard */}
          <View
            style={
              isLandscape
                ? [styles.rightPaneLandscape]
                : [styles.rightPanePortrait]
            }
          >
            <Text
              style={[styles.heroTitle, { color: theme.textPrimary as string }]}
            >
              Resulting in more secure, reliable, and maintainable software
            </Text>

            <View style={styles.cardsGrid}>
              {CARD_DATA.map((c, i) => (
                <MetricCard key={i} item={c} theme={theme} />
              ))}
            </View>
          </View>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

type MetricCardProps = {
  item: CardItem;
  theme: Theme;
};

const MetricCard: React.FC<MetricCardProps> = ({ item, theme }) => {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.card, shadowColor: theme.glow },
      ]}
    >
      <View style={styles.cardRow}>
        <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
          {item.title}
        </Text>
        <View style={styles.gradeCircle}>
          <Text style={{ color: theme.accent }}>A</Text>
        </View>
      </View>

      <View style={styles.cardValueRow}>
        <Text style={[styles.cardValue, { color: theme.textPrimary }]}>
          {item.value}
        </Text>
        <Text style={[styles.cardSubtitle, { color: theme.textSecondary }]}>
          {item.subtitle}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    height: 76,
    justifyContent: "center",
  },
  headerInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },
  logoRow: { flexDirection: "row", alignItems: "center" },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  logoText: { fontSize: 20, fontWeight: "700" },
  container: { flexGrow: 1 },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  column: { flexDirection: "column" },
  leftPaneLandscape: {
    width: "58%",
    height: 520,
    marginRight: 18,
    borderRadius: 8,
    overflow: "hidden",
    justifyContent: "center",
  },
  leftPanePortrait: {
    width: "100%",
    height: 320,
    marginBottom: 18,
    borderRadius: 8,
    overflow: "hidden",
    justifyContent: "center",
  },
  placeholderCenter: { flex: 1, alignItems: "center", justifyContent: "center" },
  placeholderText: { fontSize: 18 },
  rightPaneLandscape: { width: "40%", paddingTop: 10 },
  rightPanePortrait: { width: "100%" },
  heroTitle: { fontSize: 18, fontWeight: "700", marginBottom: 16 },
  cardsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    minHeight: 88,
    borderRadius: 8,
    padding: 12,
    marginBottom: 14,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 6,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTitle: { fontSize: 13, fontWeight: "700" },
  gradeCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.03)",
  },
  cardValueRow: { marginTop: 10 },
  cardValue: { fontSize: 20, fontWeight: "800" },
  cardSubtitle: { fontSize: 12, marginTop: 4 },
});