import { Link, useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'


const Spotify = () => {
    const { id } = useLocalSearchParams<{ id: string }>()
  return (
    <View>
      <Text>SubscriptionDetails: {id}</Text>
      <Link href="/">Go Back</Link>
    </View>
  )
}

export default Spotify