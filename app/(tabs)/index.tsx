import { Link, useRouter } from 'expo-router';
import { Bell, Calendar, CalendarClock, ChevronRight, Gift, Loader2, PlusCircle, Users } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Video, ResizeMode } from 'expo-av';
import { api } from '@/convex/_generated/api';
import { useQuery } from 'convex/react';

type Member = {
  id: string;
  name: string;
  birthday: string;
  photo: string;
  daysUntil: number;
};

export default function HomeScreen() {
  const members = useQuery(api.membros.getAll)
  const router = useRouter();

  const [stats] = useState({
    totalMembers: 247,
    birthdaysThisMonth: 12,
    upcomingToday: 3,
    notifications: 8,
  });

  const [upcomingBirthdays] = useState<Member[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      birthday: 'Dec 28',
      photo: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?w=900&auto=format&fit=crop&q=60',
      daysUntil: 0,
    },
    {
      id: '2',
      name: 'Michael Davis',
      birthday: 'Dec 29',
      photo: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?w=900&auto=format&fit=crop&q=60',
      daysUntil: 1,
    },
    {
      id: '3',
      name: 'Emily Wilson',
      birthday: 'Dec 31',
      photo: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?w=900&auto=format&fit=crop&q=60',
      daysUntil: 3,
    },
  ]);

  if (!members) return (
    <View className='absolute w-full h-full flex items-center justify-center'>
     <Loader2 className='animate-spin ' />
    </View>
  )

  return (
    <SafeAreaView className="flex-1 bg-background">
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center justify-between">
        <View>
          <Text className="text-muted-foreground text-base">Bem vindo</Text>
          <Text className="text-3xl font-bold text-foreground">Templo Rocha Eterna</Text>
        </View>
        {/* <ThemeToggle /> */}
        <Bell size={24} color="#232222" />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 128 }}>
        {/* Hero Section */}
        <View className="px-6 mb-6">
          <View className="rounded-2xl overflow-hidden" style={{ height: 210 }}>
            <Video
              source={{ uri: 'https://videos.pexels.com/video-files/7592868/7592868-uhd_2732_1318_30fps.mp4' }}
              style={{ width: '100%', height: '100%' }}
              resizeMode={ResizeMode.COVER}
              shouldPlay
              isLooping
              isMuted
            />
            <View className="absolute inset-0 bg-black/40 justify-center items-center">
              <Text className="text-white text-2xl font-bold text-center px-4">
                Contruindo uma comunidade juntos
              </Text>
              <Text className="text-white/90 text-center mt-2">
                Celebrando vidas e fortalecendo laços
              </Text>
            </View>
          </View>
        </View>

        {/* Stats Cards */}
        <View className="px-6 mb-6">
          <View className="flex-row gap-3">
            <View className="flex-1 bg-card rounded-xl p-4 border border-border justify-between gap-y-1">
              <Users className="text-primary" size={24} />
              <Text className="text-2xl font-bold text-foreground">{members?.length}</Text>
              <Text className="text-xs text-muted-foreground mt-1">Total Members</Text>
            </View>
            <View className="flex-1 bg-card rounded-xl p-4 border border-border justify-between">
              <Calendar className="text-primary" size={24} />
              <Text className="text-2xl font-bold text-foreground">{stats.birthdaysThisMonth}</Text>
              <Text className="text-xs text-muted-foreground mt-1">This Month</Text>
            </View>
          </View>
        </View>

        <View className="px-6 mb-6">
          <View className="flex-1 bg-card rounded-xl p-4 border border-border justify-between gap-y-1">
            <Users className="text-primary" size={24} />
            <Text className="text-2xl font-bold text-foreground">{members?.length}</Text>
            <Text className="text-xs text-muted-foreground mt-1">Total Members</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="px-6 mb-6">
          <Text className="text-lg font-bold text-foreground mb-3">Quick Actions</Text>
          <View className="flex-row gap-3">
            <TouchableOpacity onPress={() => router.push('/add-member')} className="flex-1 bg-primary rounded-xl p-4 items-center justify-center">
              <PlusCircle color='#efefef' className="text-primary-foreground mb-2" size={28} />
              <Text className="text-primary-foreground font-semibold text-sm">Novo</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-primary/50 rounded-xl p-4 items-center justify-center">
              <Gift color='#efefef' className="text-secondary-foreground mb-2" size={28} />
              <Text className="text-white font-semibold text-sm text-center">Mensagens</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-primary rounded-xl p-4 items-center justify-center">
              <CalendarClock color='#efefef' className="text-accent-foreground mb-2" size={28} />
              <Text className="text-accent-foreground font-semibold text-sm">Lembretes</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Today's Birthdays Alert */}
        {stats.upcomingToday > 0 && (
          <View className="px-6 mb-6">
            <View className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex-row items-center">
              <View className="bg-primary rounded-full p-2 mr-3">
                <Gift className="text-primary-foreground" size={20} />
              </View>
              <View className="flex-1">
                <Text className="text-foreground font-bold">
                  {stats.upcomingToday} Birthday{stats.upcomingToday > 1 ? 's' : ''} Today! 🎉
                </Text>
                <Text className="text-muted-foreground text-sm">
                  Don't forget to send your wishes
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Upcoming Birthdays */}
        <View className="px-6 mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-bold text-foreground">Upcoming Birthdays</Text>
            <Link href="/birthdays" asChild>
              <TouchableOpacity className="flex-row items-center">
                <Text className="text-primary text-sm mr-1">View All</Text>
                <ChevronRight className="text-primary" size={16} />
              </TouchableOpacity>
            </Link>
          </View>

          <View className="gap-3">
            {upcomingBirthdays.map((member) => (
              <TouchableOpacity
                key={member.id}
                className="bg-card rounded-xl p-4 border border-border flex-row items-center"
              >
                <View className="w-14 h-14 rounded-full bg-muted overflow-hidden mr-3">
                  <Image
                    source={{ uri: member.photo }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-foreground font-semibold text-base">{member.name}</Text>
                  <Text className="text-muted-foreground text-sm">{member.birthday}</Text>
                </View>
                <View className="items-end">
                  {member.daysUntil === 0 ? (
                    <View className="bg-primary rounded-full px-3 py-1">
                      <Text className="text-primary-foreground text-xs font-bold">TODAY</Text>
                    </View>
                  ) : (
                    <Text className="text-muted-foreground text-sm">
                      {member.daysUntil} day{member.daysUntil > 1 ? 's' : ''}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View className="px-6 mb-6">
          <Text className="text-lg font-bold text-foreground mb-3">Recent Activity</Text>
          <View className="bg-card rounded-xl border border-border overflow-hidden">
            <View className="p-4 border-b border-border">
              <View className="flex-row items-center">
                <View className="w-2 h-2 rounded-full bg-primary mr-3" />
                <View className="flex-1">
                  <Text className="text-foreground font-medium">New member added</Text>
                  <Text className="text-muted-foreground text-sm">John Smith joined the church</Text>
                </View>
                <Text className="text-muted-foreground text-xs">2h ago</Text>
              </View>
            </View>
            <View className="p-4 border-b border-border">
              <View className="flex-row items-center">
                <View className="w-2 h-2 rounded-full bg-accent mr-3" />
                <View className="flex-1">
                  <Text className="text-foreground font-medium">Birthday reminder sent</Text>
                  <Text className="text-muted-foreground text-sm">5 members notified</Text>
                </View>
                <Text className="text-muted-foreground text-xs">5h ago</Text>
              </View>
            </View>
            <View className="p-4">
              <View className="flex-row items-center">
                <View className="w-2 h-2 rounded-full bg-secondary mr-3" />
                <View className="flex-1">
                  <Text className="text-foreground font-medium">Profile updated</Text>
                  <Text className="text-muted-foreground text-sm">Mary Johnson updated info</Text>
                </View>
                <Text className="text-muted-foreground text-xs">1d ago</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}