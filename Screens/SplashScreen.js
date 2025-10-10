import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from '../Styles/SplashStyles';

const SplashScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.logo}>SNACKURAI 🥢</Text>

                <View style={styles.imageContainer}>
                    <Image
                        source={{
                            uri: 'https://cdn-icons-png.flaticon.com/512/1623/1623786.png',
                        }}
                        style={styles.ramenImage}
                    />
                </View>

                <Text style={styles.mainTitle}>Snackuraiへようこそ</Text>
                <Text style={styles.subtitle}>
                    Feel the taste of the most popular Japanese foods from anywhere and anytime.
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.replace('Home')}
                >
                    <Text style={styles.buttonText}>Get Started →</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default SplashScreen;