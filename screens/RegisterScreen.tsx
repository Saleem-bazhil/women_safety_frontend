import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import api from '../services/api';

export default function RegisterScreen({ navigation }: any) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = async () => {
        try {
            // Connect to django backend: we use phone as username so login matches
            await api.post('/register/', { username: phone, first_name: name, email, phone, password });
            Alert.alert('Success', 'Registration successful! Please login.');
            navigation.navigate('Login');
        } catch (e) {
            Alert.alert('Registration Failed', 'Could not register user');
        }
    };

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} className="px-6 bg-white">
            <Text className="text-3xl font-bold text-red-600 mb-8 text-center">Create Account</Text>

            <TextInput placeholder="Full Name" className="border border-gray-300 rounded-lg p-4 mb-4" value={name} onChangeText={setName} />
            <TextInput placeholder="Email" className="border border-gray-300 rounded-lg p-4 mb-4" value={email} onChangeText={setEmail} keyboardType="email-address" />
            <TextInput placeholder="Phone Number" className="border border-gray-300 rounded-lg p-4 mb-4" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
            <TextInput placeholder="Password" secureTextEntry className="border border-gray-300 rounded-lg p-4 mb-6" value={password} onChangeText={setPassword} />

            <TouchableOpacity className="bg-red-600 rounded-lg p-4 mb-4" onPress={handleRegister}>
                <Text className="text-white text-center font-bold text-lg">Register</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text className="text-center text-gray-600">Already have an account? <Text className="text-red-600 font-bold">Login</Text></Text>
            </TouchableOpacity>
        </ScrollView>
    );
}
