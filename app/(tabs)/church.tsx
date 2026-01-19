import { api } from '@/convex/_generated/api';
import { useCreateWorkspace } from '@/features/church/api/use-create-church';
import { useQuery } from 'convex/react';
import { useRouter } from 'expo-router';
import { Church, UserPlus } from 'lucide-react-native';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Church = {
  id: string;
  name: string;
  address?: string;
  user: any;
};

const church = () => {
  const router = useRouter();
  const churchs = useQuery(api.basedChurch.getAll)


  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-6 py-4">
        <View className="mb-4 flex-row items-center justify-between">
          <View>
            <Text className="text-2xl font-bold text-foreground">Igrejas</Text>
            {/* <Text className="mt-1 text-muted-foreground">
              {filteredMembers.length} of {MEMBERS.length} members
            </Text> */}
            <Text className="mt-1 text-muted-foreground">
              {churchs?.length} members
            </Text>
          </View>
          <View className="flex-row items-center gap-3">
            <TouchableOpacity
              onPress={() => router.push('/add-church')}
              className="flex-row items-center gap-2 rounded-full bg-primary px-6 py-4">
              <Church color="#efefef" className="text-primary-foreground" size={20} />
              <Text className="font-semibold text-primary-foreground">Add</Text>
            </TouchableOpacity>
            {/* <ThemeToggle /> */}
          </View>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: 128,
          gap: 12,
        }}>
        {churchs?.map((church) => (
          <TouchableOpacity
            key={church._id}
            // onPress={() => router.push(`/church/${church.id}`)}
            className="flex-row items-center gap-4  bg-card px-6 py-4">
            <Church className="" size={20} />
            <Text className="font-semibold">{church.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default church;
