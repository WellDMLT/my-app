import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Camera,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Users,
  Briefcase,
  Save,
  X,
} from 'lucide-react-native';
import { TextInput } from 'react-native';

export default function AddMemberScreen() {
  const router = useRouter();

  // Form state
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [birthday, setBirthday] = useState('');
  const [joinDate, setJoinDate] = useState('');
  const [primaryMinistry, setPrimaryMinistry] = useState('');
  const [smallGroup, setSmallGroup] = useState('');
  const [additionalMinistries, setAdditionalMinistries] = useState<string[]>([]);
  const [emergencyContact, setEmergencyContact] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [notes, setNotes] = useState('');

  const ministries = ['Worship', 'Youth', 'Children', 'Outreach', 'Prayer', 'Media', 'Hospitality', 'Admin'];
  const groups = ['Alpha Group', 'Beta Group', 'Gamma Group', 'Delta Group', 'Epsilon Group'];

  const handleImagePicker = () => {
    // In a real app, this would open image picker
    Alert.alert(
      'Upload Photo',
      'Choose photo source',
      [
        { text: 'Camera', onPress: () => console.log('Open camera') },
        { text: 'Gallery', onPress: () => console.log('Open gallery') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const toggleMinistry = (ministry: string) => {
    if (additionalMinistries.includes(ministry)) {
      setAdditionalMinistries(additionalMinistries.filter(m => m !== ministry));
    } else {
      setAdditionalMinistries([...additionalMinistries, ministry]);
    }
  };

  const handleSave = () => {
    // Validation
    if (!firstName.trim() || !lastName.trim()) {
      Alert.alert('Error', 'Please enter first and last name');
      return;
    }
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter email address');
      return;
    }
    if (!birthday.trim()) {
      Alert.alert('Error', 'Please enter birthday');
      return;
    }

    // In a real app, save to database
    Alert.alert(
      'Success',
      'Member added successfully!',
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
  };

  const handleCancel = () => {
    Alert.alert(
      'Discard Changes?',
      'Are you sure you want to discard this new member?',
      [
        { text: 'Keep Editing', style: 'cancel' },
        { text: 'Discard', style: 'destructive', onPress: () => router.back() },
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-border">
        <TouchableOpacity onPress={handleCancel} className="flex-row items-center">
          <ArrowLeft className="text-foreground mr-2" size={24} />
          <Text className="text-lg text-foreground">Cancel</Text>
        </TouchableOpacity>
        <Text className="text-xl font-bold text-foreground">Add Member</Text>
        <TouchableOpacity onPress={handleSave} className="flex-row items-center">
          <Save className="text-primary mr-2" size={20} />
          <Text className="text-lg text-primary font-semibold">Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 128 }}>
        {/* Profile Photo Section */}
        <View className="items-center py-8">
          <TouchableOpacity onPress={handleImagePicker} className="relative">
            {profileImage ? (
              <Image
                source={{ uri: profileImage }}
                className="w-32 h-32 rounded-full"
              />
            ) : (
              <View className="w-32 h-32 rounded-full bg-muted items-center justify-center border-2 border-dashed border-border">
                <Camera className="text-muted-foreground mb-2" size={32} />
                <Text className="text-xs text-muted-foreground">Add Photo</Text>
              </View>
            )}
            <View className="absolute bottom-0 right-0 bg-primary rounded-full p-2">
              <Camera className="text-primary-foreground" size={16} />
            </View>
          </TouchableOpacity>
          <Text className="text-sm text-muted-foreground mt-2">Tap to upload photo</Text>
        </View>

        {/* Personal Information */}
        <View className="mb-6">
          <View className="flex-row items-center mb-4">
            <User className="text-primary mr-2" size={20} />
            <Text className="text-lg font-bold text-foreground">Personal Information</Text>
          </View>

          <View className="bg-card border border-border rounded-lg p-4 gap-4">
            <View>
              <Text className="text-sm font-medium text-foreground mb-2">First Name *</Text>
              <TextInput
                value={firstName}
                onChangeText={setFirstName}
                placeholder="Enter first name"
                placeholderTextColor="#a1a1aa"
                className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
              />
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">Last Name *</Text>
              <TextInput
                value={lastName}
                onChangeText={setLastName}
                placeholder="Enter last name"
                placeholderTextColor="#a1a1aa"
                className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
              />
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">Birthday *</Text>
              <TouchableOpacity
                onPress={() => Alert.alert('Date Picker', 'In a real app, this would open a date picker')}
                className="bg-background border border-border rounded-lg px-4 py-3 flex-row items-center"
              >
                <Calendar className="text-muted-foreground mr-2" size={20} />
                <Text className={birthday ? 'text-foreground' : 'text-muted-foreground'}>
                  {birthday || 'Select birthday'}
                </Text>
              </TouchableOpacity>
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">Join Date</Text>
              <TouchableOpacity
                onPress={() => Alert.alert('Date Picker', 'In a real app, this would open a date picker')}
                className="bg-background border border-border rounded-lg px-4 py-3 flex-row items-center"
              >
                <Calendar className="text-muted-foreground mr-2" size={20} />
                <Text className={joinDate ? 'text-foreground' : 'text-muted-foreground'}>
                  {joinDate || 'Select join date'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Contact Information */}
        <View className="mb-6">
          <View className="flex-row items-center mb-4">
            <Phone className="text-primary mr-2" size={20} />
            <Text className="text-lg font-bold text-foreground">Contact Information</Text>
          </View>

          <View className="bg-card border border-border rounded-lg p-4 gap-4">
            <View>
              <Text className="text-sm font-medium text-foreground mb-2">Email *</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="email@example.com"
                placeholderTextColor="#a1a1aa"
                keyboardType="email-address"
                autoCapitalize="none"
                className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
              />
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">Phone Number</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="(555) 123-4567"
                placeholderTextColor="#a1a1aa"
                keyboardType="phone-pad"
                className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
              />
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">Address</Text>
              <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder="Street address"
                placeholderTextColor="#a1a1aa"
                multiline
                numberOfLines={2}
                className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
              />
            </View>
          </View>
        </View>

        {/* Emergency Contact */}
        <View className="mb-6">
          <View className="flex-row items-center mb-4">
            <Phone className="text-primary mr-2" size={20} />
            <Text className="text-lg font-bold text-foreground">Emergency Contact</Text>
          </View>

          <View className="bg-card border border-border rounded-lg p-4 gap-4">
            <View>
              <Text className="text-sm font-medium text-foreground mb-2">Contact Name</Text>
              <TextInput
                value={emergencyContact}
                onChangeText={setEmergencyContact}
                placeholder="Full name"
                placeholderTextColor="#a1a1aa"
                className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
              />
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">Contact Phone</Text>
              <TextInput
                value={emergencyPhone}
                onChangeText={setEmergencyPhone}
                placeholder="(555) 123-4567"
                placeholderTextColor="#a1a1aa"
                keyboardType="phone-pad"
                className="bg-background border border-border rounded-lg px-4 py-3 text-foreground"
              />
            </View>
          </View>
        </View>

        {/* Ministry & Groups */}
        <View className="mb-6">
          <View className="flex-row items-center mb-4">
            <Briefcase className="text-primary mr-2" size={20} />
            <Text className="text-lg font-bold text-foreground">Ministry & Groups</Text>
          </View>

          <View className="bg-card border border-border rounded-lg p-4 gap-4">
            <View>
              <Text className="text-sm font-medium text-foreground mb-2">Primary Ministry</Text>
              <View className="flex-row flex-wrap gap-2">
                {ministries.map((ministry) => (
                  <TouchableOpacity
                    key={ministry}
                    onPress={() => setPrimaryMinistry(ministry)}
                    className={`px-4 py-2 rounded-full border ${
                      primaryMinistry === ministry
                        ? 'bg-primary border-primary'
                        : 'bg-background border-border'
                    }`}
                  >
                    <Text
                      className={
                        primaryMinistry === ministry
                          ? 'text-primary-foreground font-semibold'
                          : 'text-foreground'
                      }
                    >
                      {ministry}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">Small Group</Text>
              <View className="flex-row flex-wrap gap-2">
                {groups.map((group) => (
                  <TouchableOpacity
                    key={group}
                    onPress={() => setSmallGroup(group)}
                    className={`px-4 py-2 rounded-full border ${
                      smallGroup === group
                        ? 'bg-primary border-primary'
                        : 'bg-background border-border'
                    }`}
                  >
                    <Text
                      className={
                        smallGroup === group
                          ? 'text-primary-foreground font-semibold'
                          : 'text-foreground'
                      }
                    >
                      {group}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">
                Additional Ministries (Optional)
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {ministries.map((ministry) => (
                  <TouchableOpacity
                    key={ministry}
                    onPress={() => toggleMinistry(ministry)}
                    className={`px-4 py-2 rounded-full border ${
                      additionalMinistries.includes(ministry)
                        ? 'bg-accent border-accent'
                        : 'bg-background border-border'
                    }`}
                  >
                    <Text
                      className={
                        additionalMinistries.includes(ministry)
                          ? 'text-accent-foreground font-semibold'
                          : 'text-foreground'
                      }
                    >
                      {ministry}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Notes */}
        <View className="mb-6">
          <View className="flex-row items-center mb-4">
            <Users className="text-primary mr-2" size={20} />
            <Text className="text-lg font-bold text-foreground">Additional Notes</Text>
          </View>

          <View className="bg-card border border-border rounded-lg p-4">
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Add any additional notes about this member..."
              placeholderTextColor="#a1a1aa"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              className="bg-background border border-border rounded-lg px-4 py-3 text-foreground min-h-[100px]"
            />
          </View>
        </View>

        {/* Action Buttons */}
        <View className="gap-3 mb-6">
          <TouchableOpacity
            onPress={handleSave}
            className="bg-primary rounded-lg py-4 flex-row items-center justify-center"
          >
            <Save className="text-primary-foreground mr-2" size={20} />
            <Text className="text-primary-foreground font-bold text-lg">Save Member</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleCancel}
            className="bg-muted rounded-lg py-4 flex-row items-center justify-center"
          >
            <X className="text-muted-foreground mr-2" size={20} />
            <Text className="text-muted-foreground font-semibold text-lg">Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}