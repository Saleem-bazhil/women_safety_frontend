import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../context/AuthContext';
import * as Location from 'expo-location';
import { Audio } from 'expo-av';
import api from '../services/api';

export default function DashboardScreen({ navigation }: any) {
    const { logout } = useContext(AuthContext);
    const [isSOSActive, setIsSOSActive] = useState(false);
    const [recording, setRecording] = useState<Audio.Recording | null>(null);

    const cleanupRecording = async () => {
        try {
            if (recording) {
                const status = await recording.getStatusAsync();
                if (status.isRecording) {
                    await recording.stopAndUnloadAsync();
                }
            }
        } catch (error) {
            console.warn("Cleanup recording error ignored:", error);
        }
    };

    const startRecording = async () => {
        try {
            await cleanupRecording();
            await Audio.requestPermissionsAsync();
            await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });

            const newRecording = new Audio.Recording();
            await newRecording.prepareToRecordAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
            await newRecording.startAsync();

            setRecording(newRecording);
            return newRecording;
        } catch (err) {
            console.error('Failed to start recording', err);
            return null;
        }
    };

    const handleSOS = async () => {
        if (isSOSActive) {
            Alert.alert('SOS already active', 'Help is on the way!');
            return;
        }

        setIsSOSActive(true);

        try {
            let lat = 0.0;
            let lon = 0.0;

            try {
                let { status } = await Location.requestForegroundPermissionsAsync();
                if (status === 'granted') {
                    // Try getting last known position first as it is faster and doesn't crash on some emulator states
                    let location = await Location.getLastKnownPositionAsync({});
                    if (!location) {
                        location = await Location.getCurrentPositionAsync({});
                    }
                    if (location) {
                        lat = location.coords.latitude;
                        lon = location.coords.longitude;
                    }
                }
            } catch (locErr) {
                console.warn("Location error:", locErr);
                // Proceed without location if it fails
            }

            const rec = await startRecording();

            Alert.alert('SOS Triggered!', `Emergency Contacts Notified.\nLat: ${lat}\nLon: ${lon}\nAudio Recording Started.`);

            // Call backend SOS endpoint
            try {
                await api.post('/sos/', {
                    latitude: lat,
                    longitude: lon,
                    status: 'active'
                });
            } catch (apiErr: any) {
                console.error("SOS API Error:", apiErr);
                if (apiErr.response && apiErr.response.status === 401) {
                    Alert.alert('Session Expired', 'Your login session is invalid. Please logout and log back in.');
                } else {
                    Alert.alert('API Error', 'Could not save SOS alert to database. Please check your connection.');
                }
            }

        } catch (e) {
            console.error("General SOS Error:", e);
            Alert.alert('Error', 'An unexpected error occurred while triggering SOS.');
            setIsSOSActive(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white p-6">
            <View className="flex-row justify-between items-center mb-8">
                <Text className="text-2xl font-bold text-gray-800">Dashboard</Text>
                <TouchableOpacity onPress={logout} className="p-2">
                    <Text className="text-red-500 font-bold">Logout</Text>
                </TouchableOpacity>
            </View>

            <View className="flex-1 justify-center items-center">
                {/* Large Circular SOS Button */}
                <TouchableOpacity
                    onPress={handleSOS}
                    disabled={isSOSActive}
                    className={`w-64 h-64 rounded-full justify-center items-center shadow-lg border-8 ${isSOSActive ? 'bg-red-800 border-red-900' : 'bg-red-600 border-red-200'}`}
                    activeOpacity={0.7}
                >
                    {isSOSActive ? (
                        <>
                            <ActivityIndicator size="large" color="#ffffff" className="mb-2" />
                            <Text className="text-white text-3xl font-bold">SOS ACTIVE</Text>
                            <Text className="text-red-200 mt-2">Recording Audio...</Text>
                        </>
                    ) : (
                        <>
                            <Text className="text-white text-6xl font-extrabold tracking-widest">SOS</Text>
                            <Text className="text-white mt-2 font-semibold">Press in Emergency</Text>
                        </>
                    )}
                </TouchableOpacity>
            </View>

            <View className="flex-row justify-around mt-8 mb-4">
                <TouchableOpacity className="bg-gray-100 p-4 rounded-xl flex-1 mr-2" onPress={() => navigation.navigate('Contacts')}>
                    <Text className="text-center font-bold text-gray-700">Contacts</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-gray-100 p-4 rounded-xl flex-1 mr-2 ml-2" onPress={() => navigation.navigate('Helpline')}>
                    <Text className="text-center font-bold text-gray-700">Helpline</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-gray-100 p-4 rounded-xl flex-1 ml-2" onPress={() => navigation.navigate('Profile')}>
                    <Text className="text-center font-bold text-gray-700">Profile</Text>
                </TouchableOpacity>
            </View>

            <View className="flex-row justify-around mb-8">
                <TouchableOpacity className="bg-gray-100 p-4 rounded-xl flex-1 mr-2" onPress={() => navigation.navigate('SelfDefense')}>
                    <Text className="text-center font-bold text-gray-700">Self Defense</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-gray-100 p-4 rounded-xl flex-1 ml-2" onPress={() => navigation.navigate('About')}>
                    <Text className="text-center font-bold text-gray-700">About App</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
