import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
    },
    headerContainer: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 10,
    },
    headerEmoji: {
        fontSize: 36,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#B04646',
        marginTop: 5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#7A3E3E',
        marginTop: 4,
    },
    card: {
        backgroundColor: '#FFF7F7',
        borderRadius: 18,
        padding: 18,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 4,
        elevation: 3,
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
    },
    recipeImage: {
        width: '100%',
        height: 400,
        borderRadius: 16,
        marginBottom: 12,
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
    navbar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#B04646',
        height: 70,
        borderTopWidth: 0.5,
        borderTopColor: '#FFFFFF',
    },
    navItem: {
        alignItems: 'center',
    },
    navEmoji: {
        fontSize: 20,
        color: '#FFFFFF',
    },
    navText: {
        color: '#FFFFFF',
        fontSize: 12,
        marginTop: 2,
    },
});
