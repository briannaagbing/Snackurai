import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    SafeAreaView,
} from 'react-native';

const SplashScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                {/* App Logo */}
                <Text style={styles.logo}>SNACKURAI</Text>

                {/* Ramen Image */}
                <View style={styles.imageContainer}>
                    <Image
                        source={{
                            uri: 'https://cdn-icons-png.flaticon.com/512/1623/1623786.png',
                        }}
                        style={styles.ramenImage}
                    />
                </View>

                {/* Title & Subtitle */}
                <Text style={styles.mainTitle}>THE TASTE OF JAPANESE FOOD</Text>
                <Text style={styles.subtitle}>
                    Feel the taste of the most popular Japanese foods from anywhere and anytime.
                </Text>

                {/* Get Started Button */}
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Text style={styles.buttonText}>Get Started →</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default SplashScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#B04646',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        width: '85%',
        alignItems: 'center',
    },
    logo: {
        fontSize: 18,
        color: '#FFF',
        fontWeight: '600',
        alignSelf: 'flex-start',
        marginBottom: 40,
        alignSelf: 'center',
    },
    imageContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
    },
    ramenImage: {
        width: 160,
        height: 160,
        resizeMode: 'contain',
    },
    mainTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 14,
        color: '#FDEFEF',
        textAlign: 'center',
        marginBottom: 40,
    },
    button: {
        backgroundColor: '#F2D0A4',
        paddingVertical: 14,
        paddingHorizontal: 60,
        borderRadius: 30,
    },
    buttonText: {
        color: '#B23B3B',
        fontSize: 16,
        fontWeight: '600',
    },
});
