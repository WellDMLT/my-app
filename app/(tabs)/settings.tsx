import { Switch } from '@/components/ui/switch';
import {
  Bell,
  Calendar,
  ChevronRight,
  Church,
  Clock,
  Download,
  Info,
  Mail,
  MapPin,
  Phone,
  Settings,
  Settings2Icon,
  Shield,
  Upload,
  Users,
  LogOut,
} from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colorScheme } from 'nativewind';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { Button } from '@/components/ui/button';
import { Link, useRouter } from 'expo-router';
import { useAuthActions } from '@convex-dev/auth/react';

export default function SettingsScreen() {
  const {signOut} = useAuthActions();
  const router = useRouter();
  const { colorScheme, setColorScheme } = useColorScheme();
  // Notification settings state
  const [birthdayNotifications, setBirthdayNotifications] = useState(true);
  const [weeklyReminders, setWeeklyReminders] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  // Reminder timing state
  const [reminderDays, setReminderDays] = useState(3);

  const user = useQuery(api.users.currentUser);

  const handleSignOut = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair da sua conta?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            await signOut();
            router.push('/login');
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center justify-between border-b border-border px-6 py-4">
        <Text className="text-2xl font-bold text-foreground">Configurações</Text>
        {/* <ThemeToggle /> */}
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 128 }}>
        <View className="flex-row items-center px-6 py-4">
          <View className="mr-4">
            <View className="h-16 w-16 rounded-xl border-2 border-dashed bg-gray-200" />
          </View>
          <View>
            <Text className="text-lg font-semibold text-foreground">{user?.name}</Text>
            <Text className="text-sm text-muted-foreground">{user?.email}</Text>
          </View>

          <Button
            onPress={() => router.push('/edit-user')}
            className="ml-auto rounded-xl text-white">
            Editar
          </Button>
        </View>
        {/* Configurações */}
        <View className="px-6 py-6">
          <View className="mb-4 flex-row items-center">
            <Settings className="mr-2 text-primary" size={20} />
            <Text className="text-lg font-bold text-foreground">Configurações</Text>
          </View>

          <View className="overflow-hidden rounded-xl border border-border bg-card">
            {/* Email Notifications */}
            <View className="flex-row items-center justify-between border-b border-border p-4">
              <View className="flex-1">
                <Text className="font-semibold text-foreground">Tema</Text>
                <Text className="mt-1 text-sm text-muted-foreground">
                  Modo {colorScheme === 'dark' ? 'Escuro' : 'Claro'}
                </Text>
              </View>

              <Switch
                checked={colorScheme === 'dark'}
                onCheckedChange={(checked) => setColorScheme(checked ? 'dark' : 'light')}
                className="bg-sky-200 dark:bg-primary"
              />
            </View>
          </View>
        </View>
        {/* Notification Preferences Section */}
        <View className="px-6 py-6">
          <View className="mb-4 flex-row items-center">
            <Bell className="mr-2 text-primary" size={20} />
            <Text className="text-lg font-bold text-foreground">Notification Preferences</Text>
          </View>

          <View className="overflow-hidden rounded-xl border border-border bg-card">
            {/* Birthday Notifications */}
            <View className="flex-row items-center justify-between border-b border-border p-4">
              <View className="flex-1">
                <Text className="font-semibold text-foreground">Birthday Notifications</Text>
                <Text className="mt-1 text-sm text-muted-foreground">
                  Get notified on member birthdays
                </Text>
              </View>
              <Switch checked={birthdayNotifications} onCheckedChange={setBirthdayNotifications} />
            </View>

            {/* Weekly Reminders */}
            <View className="flex-row items-center justify-between border-b border-border p-4">
              <View className="flex-1">
                <Text className="font-semibold text-foreground">Weekly Reminders</Text>
                <Text className="mt-1 text-sm text-muted-foreground">
                  Sunday summary of upcoming birthdays
                </Text>
              </View>
              <Switch checked={weeklyReminders} onCheckedChange={setWeeklyReminders} />
            </View>

            {/* Email Notifications */}
            <View className="flex-row items-center justify-between border-b border-border p-4">
              <View className="flex-1">
                <Text className="font-semibold text-foreground">Email Notifications</Text>
                <Text className="mt-1 text-sm text-muted-foreground">
                  Receive reminders via email
                </Text>
              </View>
              <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
            </View>

            {/* Push Notifications */}
            <View className="flex-row items-center justify-between p-4">
              <View className="flex-1">
                <Text className="font-semibold text-foreground">Push Notifications</Text>
                <Text className="mt-1 text-sm text-muted-foreground">Allow push notifications</Text>
              </View>
              <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
            </View>
          </View>
        </View>

        {/* Reminder Timing Section */}
        <View className="px-6 pb-6">
          <View className="mb-4 flex-row items-center">
            <Clock className="mr-2 text-primary" size={20} />
            <Text className="text-lg font-bold text-foreground">Reminder Timing</Text>
          </View>

          <View className="overflow-hidden rounded-xl border border-border bg-card">
            {/* Advance Notice */}
            <TouchableOpacity className="flex-row items-center justify-between border-b border-border p-4">
              <View className="flex-1">
                <Text className="font-semibold text-foreground">Advance Notice</Text>
                <Text className="mt-1 text-sm text-muted-foreground">
                  Remind me {reminderDays} days before birthday
                </Text>
              </View>
              <ChevronRight className="text-muted-foreground" size={20} />
            </TouchableOpacity>

            {/* Reminder Time */}
            <TouchableOpacity className="flex-row items-center justify-between border-b border-border p-4">
              <View className="flex-1">
                <Text className="font-semibold text-foreground">Reminder Time</Text>
                <Text className="mt-1 text-sm text-muted-foreground">9:00 AM daily</Text>
              </View>
              <ChevronRight className="text-muted-foreground" size={20} />
            </TouchableOpacity>

            {/* Snooze Duration */}
            <TouchableOpacity className="flex-row items-center justify-between p-4">
              <View className="flex-1">
                <Text className="font-semibold text-foreground">Snooze Duration</Text>
                <Text className="mt-1 text-sm text-muted-foreground">1 hour</Text>
              </View>
              <ChevronRight className="text-muted-foreground" size={20} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Data Management Section */}
        <View className="px-6 pb-6">
          <View className="mb-4 flex-row items-center">
            <Shield className="mr-2 text-primary" size={20} />
            <Text className="text-lg font-bold text-foreground">Data Management</Text>
          </View>

          <View className="overflow-hidden rounded-xl border border-border bg-card">
            {/* Export Data */}
            <TouchableOpacity className="flex-row items-center justify-between border-b border-border p-4">
              <View className="flex-1 flex-row items-center">
                <Download className="mr-3 text-primary" size={20} />
                <View className="flex-1">
                  <Text className="font-semibold text-foreground">Export Data</Text>
                  <Text className="mt-1 text-sm text-muted-foreground">
                    Download member data as CSV
                  </Text>
                </View>
              </View>
              <ChevronRight className="text-muted-foreground" size={20} />
            </TouchableOpacity>

            {/* Backup Data */}
            <TouchableOpacity className="flex-row items-center justify-between border-b border-border p-4">
              <View className="flex-1 flex-row items-center">
                <Upload className="mr-3 text-primary" size={20} />
                <View className="flex-1">
                  <Text className="font-semibold text-foreground">Backup Data</Text>
                  <Text className="mt-1 text-sm text-muted-foreground">Create cloud backup</Text>
                </View>
              </View>
              <ChevronRight className="text-muted-foreground" size={20} />
            </TouchableOpacity>

            {/* Restore Data */}
            <TouchableOpacity className="flex-row items-center justify-between p-4">
              <View className="flex-1 flex-row items-center">
                <Calendar className="mr-3 text-primary" size={20} />
                <View className="flex-1">
                  <Text className="font-semibold text-foreground">Restore Data</Text>
                  <Text className="mt-1 text-sm text-muted-foreground">Restore from backup</Text>
                </View>
              </View>
              <ChevronRight className="text-muted-foreground" size={20} />
            </TouchableOpacity>
          </View>
        </View>

        {/* About Section */}
        <View className="px-6 pb-6">
          <View className="mb-4 flex-row items-center">
            <Info className="mr-2 text-primary" size={20} />
            <Text className="text-lg font-bold text-foreground">About</Text>
          </View>

          <View className="overflow-hidden rounded-xl border border-border bg-card">
            {/* App Version */}
            <View className="flex-row items-center justify-between border-b border-border p-4">
              <Text className="font-semibold text-foreground">App Version</Text>
              <Text className="text-muted-foreground">1.0.0</Text>
            </View>

            {/* Privacy Policy */}
            <TouchableOpacity className="flex-row items-center justify-between border-b border-border p-4">
              <Text className="font-semibold text-foreground">Privacy Policy</Text>
              <ChevronRight className="text-muted-foreground" size={20} />
            </TouchableOpacity>

            {/* Terms of Service */}
            <TouchableOpacity className="flex-row items-center justify-between border-b border-border p-4">
              <Text className="font-semibold text-foreground">Terms of Service</Text>
              <ChevronRight className="text-muted-foreground" size={20} />
            </TouchableOpacity>

            {/* Help & Support */}
            <TouchableOpacity className="flex-row items-center justify-between p-4">
              <Text className="font-semibold text-foreground">Help & Support</Text>
              <ChevronRight className="text-muted-foreground" size={20} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Card */}
        <View className="px-6 pb-6">
          <View className="rounded-xl border border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10 p-6">
            <View className="mb-3 flex-row items-center">
              <Users className="mr-2 text-primary" size={24} />
              <Text className="text-lg font-bold text-foreground">Database Stats</Text>
            </View>
            <View className="flex-row justify-between">
              <View>
                <Text className="text-2xl font-bold text-primary">247</Text>
                <Text className="text-sm text-muted-foreground">Total Members</Text>
              </View>
              <View>
                <Text className="text-2xl font-bold text-primary">8</Text>
                <Text className="text-sm text-muted-foreground">Ministries</Text>
              </View>
              <View>
                <Text className="text-2xl font-bold text-primary">12</Text>
                <Text className="text-sm text-muted-foreground">This Month</Text>
              </View>
            </View>
          </View>
        </View>

        <View className="px-6 pb-6">
          <Button 
            onPress={handleSignOut} 
            className="rounded-2xl bg-destructive"
          >
            <View className="flex-row items-center">
              <LogOut className="mr-2 text-destructive-foreground" size={20} />
              <Text className="text-destructive-foreground font-semibold">Sair da Conta</Text>
            </View>
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
