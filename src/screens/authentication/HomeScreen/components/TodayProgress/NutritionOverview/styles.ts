import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  leftContainer: {
    width: 100,
  },
  calTitle: {
    fontSize: 12,
    color: "#888",
    marginBottom: 4,
  },
  calRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    fontSize: 20,
    marginRight: 6,
  },
  calValue: {
    fontSize: 20,
    fontWeight: "700",
  },
  rightContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    flex: 1,
  },
  circleGroup: {
    alignItems: "center",
  },
  percent: {
    fontSize: 14,
    fontWeight: "700",
  },
  label: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
});

export default styles;
