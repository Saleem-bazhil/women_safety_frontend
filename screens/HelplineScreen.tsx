import React from 'react';
import { View, Text, TouchableOpacity, Linking, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const helplines = [
    { id: '1', title: 'Police', number: '112' },
    { id: '2', title: 'Women Helpline', number: '1091' },
    { id: '3', title: 'Domestic Abuse', number: '181' },
    { id: '4', title: 'Ambulance', number: '102' },
];

export default function HelplineScreen({ navigation }: any) {
    const dialCall = (number: string) => {
        let phoneNumber = '';
        if (Platform.OS === 'android') {
            phoneNumber = `tel:${number}`;
        } else {
            phoneNumber = `telprompt:${number}`;
        }
        Linking.openURL(phoneNumber);
    };

    return (
        <SafeAreaView className="flex-1 bg-white p-6">
            <View className="flex-row items-center mb-8">
                <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
                    <Text className="text-red-600 font-bold">← Back</Text>
                </TouchableOpacity>
                <Text className="text-2xl font-bold text-gray-800">Helplines</Text>
            </View>

            <FlatList
                data={helplines}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        className="flex-row justify-between items-center p-4 mb-4 bg-red-50 rounded-xl border border-red-100"
                        onPress={() => dialCall(item.number)}
                    >
                        <View>
                            <Text className="font-bold text-gray-800 text-lg">{item.title}</Text>
                            <Text className="text-red-600 font-bold">{item.number}</Text>
                        </View>
                        <View className="bg-red-600 p-3 rounded-full">
                            <Text className="text-white font-bold">Call</Text>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
}
import { Platform } from 'react-native';
