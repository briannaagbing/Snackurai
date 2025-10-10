import { StyleSheet } from "react-native";

export const SplashStyles = StyleSheet.create({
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
