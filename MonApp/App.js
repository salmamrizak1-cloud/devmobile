import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      {/* Student Card */}
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>EMSI</Text>
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={styles.schoolName}>
              École Marocaine des Sciences de l’Ingénieur
            </Text>
            <Text style={styles.subtitle}>Carte d’étudiant 2025 / 2026</Text>
          </View>
        </View>

        {/* Student Photo */}
        <View style={styles.photoContainer}>
          <Image
            source={{
              uri:'https://img.freepik.com/photos-gratuite/portrait-jeune-etudiant-heureux-etre-retour-universite_23-2148586577.jpg?semt=ais_hybrid&w=740&q=80',
            }}
            style={styles.photo}
          />
        </View>

        {/* Student Info */}
        <View style={styles.infoSection}>
          <Text style={styles.label}>Nom & Prénom :</Text>
          <Text style={styles.value}>Salma Mrizak</Text>

          <Text style={styles.label}>Niveau :</Text>
          <Text style={styles.value}>4éme Année IIR </Text>

          <Text style={styles.label}>CIN :</Text>
          <Text style={styles.value}>BL000000</Text>

          <Text style={styles.label}>Matricule :</Text>
          <Text style={styles.value}>C-2025-002010</Text>

          <Text style={styles.label}>Date de naissance :</Text>
          <Text style={styles.value}>12 / 03 / 2003</Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.validity}>380 Boulevard Brahim Roudani-Casablanca</Text>
          <Text style={styles.signature}>C-2025-002010</Text>
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e8efff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    width: 320,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  logoContainer: {
    backgroundColor: "#05590bff",
    borderRadius: 10,
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
  },
  headerTextContainer: {
    marginLeft: 10,
    flex: 1,
  },
  schoolName: {
    fontWeight: "700",
    fontSize: 14,
    color: "#224c09ff",
  },
  subtitle: {
    fontSize: 12,
    color: "#555",
  },
  photoContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  infoSection: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: "#555",
    fontWeight: "600",
  },
  value: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111",
    marginBottom: 8,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 10,
  },
  validity: {
    fontSize: 13,
    color: "#333",
    fontWeight: "600",
  },
  signature: {
    fontSize: 12,
    color: "#555",
    textAlign: "right",
    marginTop: 6,
  },
});
