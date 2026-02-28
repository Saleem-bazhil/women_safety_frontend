import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SelfDefenseScreen({ navigation }: any) {
    return (
        <SafeAreaView className="flex-1 bg-white p-6">
            <View className="flex-row items-center mb-8">
                <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
                    <Text className="text-red-600 font-bold">← Back</Text>
                </TouchableOpacity>
                <Text className="text-2xl font-bold text-gray-800">Self Defense</Text>
            </View>

            <ScrollView>
                <View className="mb-6 p-4 bg-gray-50 rounded-xl">
                    <Text className="text-lg font-bold text-gray-800 mb-2">1. Stay Aware</Text>
                    <Text className="text-gray-600">Always be aware of your surroundings. Avoid looking down at your phone when walking alone at night.</Text>
                </View>

                <View className="mb-6 p-4 bg-gray-50 rounded-xl">
                    <Text className="text-lg font-bold text-gray-800 mb-2">2. Trust your Instincts</Text>
                    <Text className="text-gray-600">If a situation or person makes you feel uncomfortable, leave immediately. Don't worry about being polite.</Text>
                </View>

                <View className="mb-6 p-4 bg-gray-50 rounded-xl">
                    <Text className="text-lg font-bold text-gray-800 mb-2">3. Vulnerable Spots</Text>
                    <Text className="text-gray-600">During an attack, aim for the eyes, nose, throat, or groin to maximize your chance of escaping quickly.</Text>
                </View>

                <View className="mb-6 p-4 bg-gray-50 rounded-xl">
                    <Text className="text-lg font-bold text-gray-800 mb-2">4. Use your Voice</Text>
                    <Text className="text-gray-600">Shout "FIRE" instead of "HELP". People are more likely to respond to a fire alarm.</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
