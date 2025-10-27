import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
}

const ChatBot = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "Hey there 👋", sender: "bot" },
    { id: "2", text: "Hi! How are you?", sender: "user" },
  ]);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      text: message,
      sender: "user",
    };
    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
  };

  const renderItem = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.messageBubble,
        item.sender === "user" ? styles.userBubble : styles.botBubble,
      ]}
    >
      <Text
        style={[
          styles.messageText,
          item.sender === "user" ? styles.userText : styles.botText,
        ]}
      >
        {item.text}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
      >
        {/* Chat messages */}
        <FlatList
          data={messages}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
        />

        {/* Chat Input */}
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="camera-outline" size={22} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="apps-outline" size={22} color="#666" />
          </TouchableOpacity>

          <TextInput
            style={styles.textInput}
            placeholder="Message..."
            placeholderTextColor="#999"
            value={message}
            onChangeText={setMessage}
          />

          {message.trim().length === 0 ? (
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="mic-outline" size={22} color="#666" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.iconButton} onPress={handleSend}>
              <Ionicons name="send-outline" size={22} color="#007AFF" />
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatBot;

const styles = StyleSheet.create({
  safeArea: {
    // flex: 1,
    height:'94%',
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
