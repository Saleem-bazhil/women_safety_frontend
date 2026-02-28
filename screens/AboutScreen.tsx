import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen({ navigation }: any) {
    return (
        <SafeAreaView className="flex-1 bg-white p-6">
            <View className="flex-row items-center mb-8">
                <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
                    <Text className="text-red-600 font-bold">← Back</Text>
                </TouchableOpacity>
                <Text className="text-2xl font-bold text-gray-800">About App</Text>
            </View>

            <View className="flex-1 justify-center items-center">
                <Text className="text-3xl font-extrabold text-red-600 mb-2">Smart Women Safety</Text>
                <Text className="text-gray-500 mb-8">Version 1.0.0</Text>

                <Text className="text-center text-gray-600 mb-8 px-4">
                    Dedicated to women's safety. This application allows for instant SOS alerts, background location tracking, and quick emergency contacts coordination.
                </Text>

                <Text className="font-bold text-gray-800 mt-8 mb-2">Developer info:</Text>
                <Text className="text-gray-500">Antigravity AI Agent</Text>
            </View>
        </SafeAreaView>
    );
}
