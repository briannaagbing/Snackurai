import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SplashStyles } from '../Styles/SplashStyles';

const SplashScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={SplashStyles.container}>
            <View style={SplashStyles.content}>
                <Text style={SplashStyles.logo}>SNACKURAI 🥢</Text>

                <View style={SplashStyles.imageContainer}>
                    <Image
                        source={{
                            uri: 'https://cdn-icons-png.flaticon.com/512/1623/1623786.png',
                        }}
                        style={SplashStyles.ramenImage}
                    />
                </View>

                <Text style={SplashStyles.mainTitle}>Snackuraiへようこそ</Text>
                <Text style={SplashStyles.subtitle}>
                    Feel the taste of the most popular Japanese foods from anywhere and anytime.
                </Text>

                <TouchableOpacity
                    style={SplashStyles.button}
                    onPress={() => navigation.replace('Home')}
                >
                    <Text style={SplashStyles.buttonText}>Get Started →</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default SplashScreen;