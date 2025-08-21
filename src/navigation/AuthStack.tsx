import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, Button } from 'react-native';

const Stack = createStackNavigator();

import type { StackNavigationProp } from '@react-navigation/stack';

type AuthStackParamList = {
    Login: undefined;
    Signup: undefined;
    ForgotPassword: undefined;
};

type AuthScreenNavigationProp = StackNavigationProp<AuthStackParamList>;

const LoginScreen = ({ navigation }: { navigation: AuthScreenNavigationProp }) => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Login Screen</Text>
        <Button title="Go to Signup" onPress={() => navigation.navigate('Signup')} />
        <Button title="Forgot Password?" onPress={() => navigation.navigate('ForgotPassword')} />
    </View>
);

const SignupScreen = ({ navigation }: { navigation: AuthScreenNavigationProp }) => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Signup Screen</Text>
        <Button title="Go to Login" onPress={() => navigation.navigate('Login')} />
    </View>
);

const ForgotPasswordScreen = ({ navigation }: { navigation: AuthScreenNavigationProp }) => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Forgot Password Screen</Text>
        <Button title="Go to Login" onPress={() => navigation.navigate('Login')} />
    </View>
);

const AuthStack = () => (
    <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
);

export default AuthStack;