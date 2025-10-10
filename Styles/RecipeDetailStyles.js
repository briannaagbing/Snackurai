import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingTop: 20,
    },
    scrollContainer: {
        paddingHorizontal: 16,
        paddingBottom: 100,
    },
    imageContainer: {
        height: 400, // Taller container for full image display
        marginBottom: 16,
    },
    imageScrollContent: {
        paddingHorizontal: 16,
    },
    imageWrapper: {
        borderRadius: 18,
        overflow: 'hidden',
        marginRight: 16,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    recipeImage: {
        height: 400, // Makes image longer vertically
        borderRadius: 18,
        resizeMode: 'cover', // Keeps natural proportions
    },
    indicatorContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
    },
    recipeTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#B04646',
        marginBottom: 6,
        textAlign: 'center',
    },
    meta: {
        fontSize: 13,
        color: '#7A3E3E',
        marginBottom: 12,
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        color: '#333',
        marginBottom: 12,
        lineHeight: 20,
        textAlign: 'center',
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#B04646',
        marginTop: 10,
        marginBottom: 6,
    },
    textItem: {
        fontSize: 14,
        color: '#333',
        marginLeft: 8,
        marginBottom: 2,
        lineHeight: 20,
    },
    divider: {
        borderBottomColor: '#E5B4B4',
        borderBottomWidth: 1,
        marginVertical: 8,
    },
    spacer: {
        height: 12,
    },
});
