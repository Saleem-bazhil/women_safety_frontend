import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';

export default function ContactsScreen({ navigation }: any) {
    const [contacts, setContacts] = useState<{ id: string, name: string, phone: string }[]>([]);
    const [newName, setNewName] = useState('');
    const [newPhone, setNewPhone] = useState('');

    useEffect(() => {
        // TODO: fetch contacts from backend
        // api.get('/contacts/').then(res => setContacts(res.data)).catch(console.error);
        setContacts([
            { id: '1', name: 'Mom', phone: '9876543210' },
            { id: '2', name: 'Dad', phone: '9876543211' }
        ]);
    }, []);

    const handleAddContact = async () => {
        if (!newName || !newPhone) return;
        try {
            // TODO: add contact to backend
            // const res = await api.post('/contacts/', { name: newName, phone: newPhone });
            // setContacts([...contacts, res.data]);
            const newContact = { id: Math.random().toString(), name: newName, phone: newPhone };
            setContacts([...contacts, newContact]);
            setNewName('');
            setNewPhone('');
        } catch (e) {
            Alert.alert('Error', 'Failed to add contact');
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white p-6">
            <View className="flex-row items-center mb-8">
                <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
                    <Text className="text-red-600 font-bold">← Back</Text>
                </TouchableOpacity>
                <Text className="text-2xl font-bold text-gray-800">Emergency Contacts</Text>
            </View>

            <View className="mb-6 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <Text className="font-bold text-gray-700 mb-2">Add New Contact</Text>
                <TextInput
                    placeholder="Name"
                    className="border border-gray-300 bg-white rounded-lg p-3 mb-3"
                    value={newName}
                    onChangeText={setNewName}
                />
                <TextInput
                    placeholder="Phone Number"
                    className="border border-gray-300 bg-white rounded-lg p-3 mb-3"
                    keyboardType="phone-pad"
                    value={newPhone}
                    onChangeText={setNewPhone}
                />
                <TouchableOpacity className="bg-red-600 rounded-lg p-3" onPress={handleAddContact}>
                    <Text className="text-white text-center font-bold">Add Contact</Text>
                </TouchableOpacity>
            </View>

            <Text className="font-bold text-gray-700 mb-2">Saved Contacts</Text>
            <FlatList
                data={contacts}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View className="flex-row justify-between items-center p-4 border-b border-gray-100">
                        <View>
                            <Text className="font-bold text-gray-800 text-lg">{item.name}</Text>
                            <Text className="text-gray-500">{item.phone}</Text>
                        </View>
                        <TouchableOpacity className="bg-red-100 p-2 rounded-full">
                            <Text className="text-red-600 text-xs font-bold">Remove</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}
