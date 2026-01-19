import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const EditUser = () => {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-row items-center justify-between border-b border-border px-6 py-4">
        <Text className="text-2xl font-bold text-foreground">Detalhes do Usuários</Text>
        {/* <ThemeToggle /> */}
      </View>
    </SafeAreaView>
  )
}

export default EditUser