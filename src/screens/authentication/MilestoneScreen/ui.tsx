
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CustomHeader from '@components/atoms/CustomHeader'
import MilestoneNotification from './components/MilestoneNotification'
import CustomImageGrocery from '@components/atoms/CustomImageGrocery'

const MilestoneUI = () => {
  return (
      <SafeAreaView >
      <CustomHeader/>
      <MilestoneNotification/>
      <CustomImageGrocery/>
    </SafeAreaView>
  )
}

export default MilestoneUI