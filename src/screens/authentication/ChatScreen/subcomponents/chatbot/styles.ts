import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  safeArea: {
    height: "94%",
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
  },
  messageList: {
    flexGrow: 1,
    padding: 10,
    justifyContent: "flex-end",
  },
  messageBubble: {
    maxWidth: "75%",
    padding: 10,
    borderRadius: 18,
    marginVertical: 4,
  },
  userBubble: {
    backgroundColor: "#007AFF",
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  botBubble: {
    backgroundColor: "#E5E5EA",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
  },
  userText: {
    color: "#fff",
  },
  botText: {
    color: "#000",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    borderRadius: 20,
    marginHorizontal: 10,
    marginBottom: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  iconButton: {
    paddingHorizontal: 6,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 10,
    color: "#000",
  },
});

export default styles;
