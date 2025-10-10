import React from 'react';
import { 
    View, 
    Text, 
    TouchableOpacity, 
    Image,  
    StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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

                <Text style={styles.mainTitle}>THE TASTE OF JAPANESE FOOD</Text>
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
        marginBottom: 40,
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
