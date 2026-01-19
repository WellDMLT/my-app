import React from 'react';
import { View, Text } from 'react-native';
import { AlertCircle } from 'lucide-react-native';

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null;

  return (
    <View className="mb-4 bg-destructive/10 rounded-xl p-3 flex-row items-center">
      <AlertCircle className="text-destructive mr-2" size={18} />
      <Text className="text-destructive text-sm flex-1">{message}</Text>
    </View>
  );
}
