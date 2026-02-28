import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

export default function LoginScreen({ navigation }: any) {
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);

    const handleLogin = async () => {
        try {
            // Call real Django backend
            const response = await api.post('/login/', { username: phone, password });

            // SimpleJWT returns access and refresh tokens
            if (response.data && response.data.access) {
                login(response.data.access);
            } else {
                throw new Error("No token returned");
            }
        } catch (e) {
            Alert.alert('Login Failed', 'Invalid credentials');
        }
    };

    return (
        <View className="flex-1 justify-center px-6 bg-white">
            <Text className="text-3xl font-bold text-red-600 mb-8 text-center">Smart Women Safety</Text>

            <TextInput
                placeholder="Phone Number"
                className="border border-gray-300 rounded-lg p-4 mb-4"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
            />

            <TextInput
                placeholder="Password"
                secureTextEntry
                className="border border-gray-300 rounded-lg p-4 mb-6"
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity
                className="bg-red-600 rounded-lg p-4 mb-4"
                onPress={handleLogin}
            >
                <Text className="text-white text-center font-bold text-lg">Login</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text className="text-center text-gray-600">Don't have an account? <Text className="text-red-600 font-bold">Sign Up</Text></Text>
            </TouchableOpacity>
        </View>
    );
}
