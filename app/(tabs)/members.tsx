import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Filter, Phone, Mail, Calendar, UserPlus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Input } from '@/components/ui/input';

type Member = {
  id: string;
  name: string;
  photo: string;
  birthday: string;
  phone: string;
  email: string;
  ministry: string;
  group: string;
};

const MINISTRIES = ['All', 'Worship', 'Youth', 'Children', 'Outreach', 'Prayer', 'Media'];

const GROUPS = ['All Groups', 'Small Group A', 'Small Group B', 'Small Group C', 'Choir', 'Ushers'];

const MEMBERS: Member[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    photo:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&auto=format&fit=crop&q=60',
    birthday: 'March 15, 1985',
    phone: '(555) 123-4567',
    email: 'sarah.j@email.com',
    ministry: 'Worship',
    group: 'Choir',
  },
  {
    id: '2',
    name: 'Michael Chen',
    photo:
      'https://images.unsplash.com/photo-1546572797-e8c933a75a1f?w=900&auto=format&fit=crop&q=60',
    birthday: 'July 22, 1990',
    phone: '(555) 234-5678',
    email: 'mchen@email.com',
    ministry: 'Youth',
    group: 'Small Group A',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    photo:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&auto=format&fit=crop&q=60',
    birthday: 'November 8, 1988',
    phone: '(555) 345-6789',
    email: 'emily.r@email.com',
    ministry: 'Children',
    group: 'Small Group B',
  },
  {
    id: '4',
    name: 'David Thompson',
    photo:
      'https://images.unsplash.com/photo-1546572797-e8c933a75a1f?w=900&auto=format&fit=crop&q=60',
    birthday: 'January 30, 1982',
    phone: '(555) 456-7890',
    email: 'dthompson@email.com',
    ministry: 'Outreach',
    group: 'Small Group C',
  },
  {
    id: '5',
    name: 'Rachel Kim',
    photo:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&auto=format&fit=crop&q=60',
    birthday: 'May 12, 1995',
    phone: '(555) 567-8901',
    email: 'rachel.k@email.com',
    ministry: 'Prayer',
    group: 'Choir',
  },
  {
    id: '6',
    name: 'James Wilson',
    photo:
      'https://images.unsplash.com/photo-1546572797-e8c933a75a1f?w=900&auto=format&fit=crop&q=60',
    birthday: 'September 5, 1987',
    phone: '(555) 678-9012',
    email: 'jwilson@email.com',
    ministry: 'Media',
    group: 'Ushers',
  },
  {
    id: '7',
    name: 'Lisa Anderson',
    photo:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&auto=format&fit=crop&q=60',
    birthday: 'December 18, 1992',
    phone: '(555) 789-0123',
    email: 'lisa.a@email.com',
    ministry: 'Worship',
    group: 'Small Group A',
  },
  {
    id: '8',
    name: 'Robert Martinez',
    photo:
      'https://images.unsplash.com/photo-1546572797-e8c933a75a1f?w=900&auto=format&fit=crop&q=60',
    birthday: 'April 25, 1980',
    phone: '(555) 890-1234',
    email: 'rmartinez@email.com',
    ministry: 'Youth',
    group: 'Small Group B',
  },
];

export default function MembersScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMinistry, setSelectedMinistry] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  // Filter members based on search and ministry
  const filteredMembers = MEMBERS.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMinistry = selectedMinistry === 'All' || member.ministry === selectedMinistry;
    return matchesSearch && matchesMinistry;
  });

  return (
    <SafeAreaView className="flex-1 bg-background">
      {/* Header */}
      <View className="px-6 py-4">
        <View className="mb-4 flex-row items-center justify-between">
          <View>
            <Text className="text-2xl font-bold text-foreground">Members</Text>
            <Text className="mt-1 text-muted-foreground">
              {filteredMembers.length} of {MEMBERS.length} members
            </Text>
          </View>
          <View className="flex-row items-center gap-3">
            <TouchableOpacity
              onPress={() => router.push('/add-member')}
              className="flex-row items-center gap-2 rounded-full bg-primary px-6 py-4">
              <UserPlus color="#efefef" className="text-primary-foreground" size={20} />
              <Text className="font-semibold text-primary-foreground">Add</Text>
            </TouchableOpacity>
            {/* <ThemeToggle /> */}
          </View>
        </View>

        {/* Search Bar */}
        <View className="mb-3 flex-row items-center rounded-2xl border border-border bg-card px-4 py-3">
          <Search className="mr-3 text-muted-foreground" size={20} />

          <Input
            value={searchQuery}
            onChangeText={setSearchQuery}
            keyboardType="email-address"
            textContentType="emailAddress"
            autoComplete="email"
            placeholder="Email"
            className="flex-1 border-0 bg-transparent p-0 text-foreground ml-2"
          />

          <TouchableOpacity onPress={() => setShowFilters(!showFilters)} className="ml-3">
            <Filter className={showFilters ? 'text-primary' : 'text-muted-foreground'} size={20} />
          </TouchableOpacity>
        </View>

        {/* Ministry Filter Pills */}
        {showFilters && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingBottom: 8 }}>
            {MINISTRIES.map((ministry) => (
              <TouchableOpacity
                key={ministry}
                onPress={() => setSelectedMinistry(ministry)}
                className={`rounded-full px-4 py-2 ${
                  selectedMinistry === ministry ? 'bg-primary' : 'bg-secondary'
                }`}>
                <Text
                  className={`font-medium ${
                    selectedMinistry === ministry
                      ? 'text-primary-foreground'
                      : 'text-secondary-foreground'
                  }`}>
                  {ministry}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      {/* Members List */}
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: 128,
          gap: 12,
        }}>
        {filteredMembers.length === 0 ? (
          <View className="items-center py-12">
            <Search className="mb-4 text-muted-foreground" size={48} />
            <Text className="text-center text-xl font-bold text-foreground">No Members Found</Text>
            <Text className="mt-2 text-center text-muted-foreground">
              Try adjusting your search or filters
            </Text>
          </View>
        ) : (
          filteredMembers.map((member) => (
            <TouchableOpacity
              key={member.id}
              onPress={() => router.push('/member-detail')}
              className="overflow-hidden rounded-2xl border border-border bg-card">
              <View className="p-4">
                {/* Member Header */}
                <View className="mb-3 flex-row items-center">
                  <Image
                    source={{ uri: member.photo }}
                    className="h-16 w-16 rounded-full bg-muted"
                  />
                  <View className="ml-4 flex-1">
                    <Text className="text-lg font-bold text-foreground">{member.name}</Text>
                    <View className="mt-1 flex-row items-center gap-2">
                      <View className="rounded-full bg-primary/10 px-2 py-1">
                        <Text className="text-xs font-medium text-primary">{member.ministry}</Text>
                      </View>
                      <View className="rounded-full bg-secondary px-2 py-1">
                        <Text className="text-xs font-medium text-secondary-foreground">
                          {member.group}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Member Details */}
                <View className="gap-2 border-t border-border pt-3">
                  <View className="flex-row items-center">
                    <Calendar className="mr-3 text-muted-foreground" size={16} />
                    <Text className="flex-1 text-foreground">{member.birthday}</Text>
                  </View>
                  <View className="flex-row items-center">
                    <Phone className="mr-3 text-muted-foreground" size={16} />
                    <Text className="flex-1 text-foreground">{member.phone}</Text>
                  </View>
                  <View className="flex-row items-center">
                    <Mail className="mr-3 text-muted-foreground" size={16} />
                    <Text className="flex-1 text-foreground">{member.email}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
