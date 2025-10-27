import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  viewMoreText: {
    fontSize: 14,
    color: "#007AFF",
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    margin: 15,
    gap: 10,
  },
  footerImage: {
    width: 30,
    height: 30,
    borderRadius: 100,
  },
  footerMessage: {
    fontSize: 14,
    color: "#444",
  },
});

export default styles;
