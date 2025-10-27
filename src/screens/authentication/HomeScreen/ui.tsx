import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CustomHeader from '@components/atoms/CustomHeader'
import TodayProgress from './components/TodayProgress'
import CustomImageGrocery from '@components/atoms/CustomImageGrocery'



const HomeScreenUI = () => {
  return (
    <SafeAreaView>
      <CustomHeader/>
      <TodayProgress/>
      <CustomImageGrocery/>
    </SafeAreaView>
  )
}

export default HomeScreenUI