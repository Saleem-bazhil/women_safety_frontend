import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, ActivityIndicator, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';

export default function ContactsScreen({ navigation }: any) {
    const [contacts, setContacts] = useState<{ id: string, name: string, phone: string }[]>([]);
    const [newName, setNewName] = useState('');
    const [newPhone, setNewPhone] = useState('');
    const [loading, setLoading] = useState(true);
    const [adding, setAdding] = useState(false);

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const res = await api.get('/contacts/');
            setContacts(res.data);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load emergency contacts.');
        } finally {
            setLoading(false);
        }
    };

    const handleAddContact = async () => {
        if (!newName.trim() || !newPhone.trim()) {
            Alert.alert('Validation Error', 'Please enter both name and phone number.');
            return;
        }

        setAdding(true);
        try {
            const res = await api.post('/contacts/', { name: newName.trim(), phone: newPhone.trim() });
            setContacts([...contacts, res.data]);
            setNewName('');
            setNewPhone('');
            Alert.alert('Success', 'Contact added successfully.');
        } catch (e: any) {
            console.error(e);
            Alert.alert('Error', e.response?.data?.detail || 'Failed to add contact verify your connection.');
        } finally {
            setAdding(false);
        }
    };

    const handleDeleteContact = async (id: string) => {
        try {
            await api.delete(`/contacts/${id}/`);
            setContacts(contacts.filter(contact => contact.id !== id));
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to delete contact.');
        }
    };

    const confirmDelete = (id: string, name: string) => {
        Alert.alert(
            "Delete Contact",
            `Are you sure you want to remove ${name}?`,
            [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", style: "destructive", onPress: () => handleDeleteContact(id) }
            ]
        );
    };

    const handleCallContact = (phone: string, name: string) => {
        Alert.alert(
            `Call ${name}`,
            `Would you like to dial ${phone}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Call",
                    onPress: () => Linking.openURL(`tel:${phone}`).catch(() => {
                        Alert.alert('Error', 'Device cannot make phone calls.');
                    })
                }
            ]
        );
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
                <TouchableOpacity
                    className={`rounded-lg p-3 ${adding ? 'bg-red-400' : 'bg-red-600'}`}
                    onPress={handleAddContact}
                    disabled={adding}
                >
                    {adding ? (
                        <ActivityIndicator size="small" color="#ffffff" />
                    ) : (
                        <Text className="text-white text-center font-bold">Add Contact</Text>
                    )}
                </TouchableOpacity>
            </View>

            <Text className="font-bold text-gray-700 mb-2">Saved Contacts</Text>

            {loading ? (
                <ActivityIndicator size="large" color="#dc2626" className="mt-4" />
            ) : contacts.length === 0 ? (
                <Text className="text-gray-500 text-center mt-4">No emergency contacts saved yet.</Text>
            ) : (
                <FlatList
                    data={contacts}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View className="flex-row justify-between items-center p-4 border-b border-gray-100">
                            <View className="flex-2">
                                <Text className="font-bold text-gray-800 text-lg">{item.name}</Text>
                                <Text className="text-gray-500">{item.phone}</Text>
                            </View>
                            <View className="flex-row gap-2">
                                <TouchableOpacity onPress={() => handleCallContact(item.phone, item.name)} className="bg-green-100 p-2 rounded-full px-4">
                                    <Text className="text-green-700 text-xs font-bold">Call</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => confirmDelete(item.id, item.name)} className="bg-red-100 p-2 rounded-full px-3">
                                    <Text className="text-red-600 text-xs font-bold">Remove</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                />
            )}
        </SafeAreaView>
    );
}
