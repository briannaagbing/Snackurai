import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContainer: {
        paddingHorizontal: 16,
        paddingBottom: 100,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 20,
        marginBottom: 10,
        paddingHorizontal: 16,
    },
    backButton: {
        fontSize: 24,
        color: '#B04646',
        marginRight: 10,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#B04646',
    },
    favoriteButton: {
        fontSize: 24,
        color: '#B04646',
    },
    imageContainer: {
        width: '100%',
        height: 300,
        marginBottom: 12,
    },
    recipeImage: {
        width: '100%',
        height: 300,
        borderRadius: 16,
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
