import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#8B5CF6", // Purple gradient base
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  iconContainer: {
    marginRight: 12,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 25,
    padding: 8,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "700",
  },
  subtitle: {
    color: "#F3E8FF",
    fontSize: 13,
    marginTop: 2,
  },
  closeButton: {
    marginLeft: 8,
  },
});
