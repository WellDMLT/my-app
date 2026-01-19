import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { Loader2 } from 'lucide-react-native';

interface LoadingProps {
  message?: string;
}

export function Loading({ message }: LoadingProps) {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <View className="items-center">
        <Loader2 className="text-primary animate-spin mb-4" size={48} />
        {message && (
          <Text className="text-muted-foreground text-center mt-2">
            {message}
          </Text>
        )}
      </View>
    </View>
  );
}
