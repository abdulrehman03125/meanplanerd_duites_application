
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CustomHeader from '@components/atoms/CustomHeader'
import ChatBot from './subcomponents/chatbot'


const ChatScreenUI = () => {
  return (
    <SafeAreaView>
      <CustomHeader/>
      <ChatBot/>
    </SafeAreaView>
  )
}

export default ChatScreenUI