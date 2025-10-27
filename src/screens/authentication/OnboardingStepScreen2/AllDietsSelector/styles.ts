 import { StyleSheet } from "react-native";

 const styles = StyleSheet.create({
  container: {
    marginTop:30,
    marginLeft:25,
    // flex: 1,
    padding: 20,
  },
  row: {
    justifyContent: "flex-start",
    marginBottom: 10,
  },
  chip: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 25,
    marginRight: 8,
    backgroundColor: "white",
  },
  chipSelected: {
    backgroundColor: "#8A2BE2",
    borderColor: "#8A2BE2",
  },
  text: {
    color: "#000",
    fontSize: 16,
  },
  textSelected: {
    color: "#fff",
  },
});


 export default styles;