import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';

export default function ProfileScreen({ navigation }: any) {
    const [profile, setProfile] = useState({ name: '', email: '', phone: '' });

    useEffect(() => {
        // TODO: fetch profile from backend
        // api.get('/profile/').then(res => setProfile(res.data)).catch(console.error);
        setProfile({ name: 'Jane Doe', email: 'jane@example.com', phone: '1234567890' });
    }, []);

    const handleSave = async () => {
        try {
            // TODO: save profile to backend
            // await api.put('/profile/', profile);
            Alert.alert('Success', 'Profile updated successfully');
        } catch (e) {
            Alert.alert('Error', 'Failed to update profile');
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white p-6">
            <View className="flex-row items-center mb-8">
                <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
                    <Text className="text-red-600 font-bold">← Back</Text>
                </TouchableOpacity>
                <Text className="text-2xl font-bold text-gray-800">My Profile</Text>
            </View>

            <Text className="text-gray-600 mb-2 font-semibold">Full Name</Text>
            <TextInput
                className="border border-gray-300 rounded-lg p-4 mb-4"
                value={profile.name}
                onChangeText={(text) => setProfile({ ...profile, name: text })}
            />

            <Text className="text-gray-600 mb-2 font-semibold">Email Address</Text>
            <TextInput
                className="border border-gray-300 rounded-lg p-4 mb-4 bg-gray-100"
                value={profile.email}
                editable={false}
            />

            <Text className="text-gray-600 mb-2 font-semibold">Phone Number</Text>
            <TextInput
                className="border border-gray-300 rounded-lg p-4 mb-8 bg-gray-100"
                value={profile.phone}
                editable={false}
            />

            <TouchableOpacity className="bg-red-600 rounded-lg p-4" onPress={handleSave}>
                <Text className="text-white text-center font-bold text-lg">Save Changes</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}
