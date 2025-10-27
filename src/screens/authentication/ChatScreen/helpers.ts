// import React from "react";
// import { View, Text } from "react-native";
// import { MessageType } from "./types"; // ✅ Correct import
// import styles from "./styles";

// // ✅ Properly typed function with React.FC-style typing
// export const renderMessage = (item: MessageType) => {
//   return (
//     <View
//       style={[
//         styles.messageBubble,
//         item.sender === "user" ? styles.userBubble : styles.botBubble,
//       ]}
//     >
//       <Text
//         style={[
//           styles.messageText,
//           item.sender === "user" ? styles.userText : styles.botText,
//         ]}
//       >
//         {item.text}
//       </Text>
//     </View>
//   );
// };
