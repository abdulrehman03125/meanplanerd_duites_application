import { Dispatch, SetStateAction } from "react";
import { MessageType } from "./types";

export const handleSendMessage = (
  message: string,
  setMessage: Dispatch<SetStateAction<string>>,
  setMessages: Dispatch<SetStateAction<MessageType[]>>
) => {
  if (!message.trim()) return;

  const newMessage: MessageType = {
    id: Date.now().toString(),
    text: message,
    sender: "user",
  };

  setMessages((prev) => [...prev, newMessage]);
  setMessage("");
};


 

// export const handleSendMessage = (
//   message: string,
//   setMessage: React.Dispatch<React.SetStateAction<string>>,
//   setMessages: React.Dispatch<React.SetStateAction<MessageType[]>>
// ) => {
//   if (!message.trim()) return;

//   const newUserMsg: Message = {
//     id: Date.now().toString(),
//     text: message,
//     sender: "user",
//   };

//   setMessages((prev) => [...prev, newUserMsg]);
//   setMessage("");

//   // Simulate bot typing
//   const typingMsg: Message = {
//     id: (Date.now() + 1).toString(),
//     text: "typing...",
//     sender: "bot",
//   };
//   setMessages((prev) => [...prev, typingMsg]);

//   setTimeout(() => {
//     setMessages((prev) =>
//       prev
//         .filter((msg) => msg.text !== "typing...")
//         .concat({
//           id: (Date.now() + 2).toString(),
//           text: "I'm doing great! How can I help you today?",
//           sender: "bot",
//         })
//     );
//   }, 1500);
// };
