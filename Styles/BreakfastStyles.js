import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        paddingHorizontal: 16,
    },
    header: {
        color: '#B04646',
        fontSize: 24,
        fontWeight: '800',
        textAlign: 'center',
        marginVertical: 20,
    },
    card: {
        backgroundColor: '#FFEAEA',
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 4,
        elevation: 3,
    },
    recipeTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#B04646',
        marginBottom: 5,
    },
    meta: {
        fontSize: 13,
        color: '#7A3E3E',
        marginBottom: 10,
    },
    recipeImage: {
        width: '100%',
        height: 450,
        borderRadius: 12,
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#B04646',
        marginTop: 8,
        marginBottom: 4,
    },
    textItem: {
        fontSize: 14,
        color: '#333',
        marginLeft: 8,
        marginBottom: 2,
    },
    sectionSpacing: {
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
    separator: {
    borderBottomColor: '#B04646',
    borderBottomWidth: 1,
    marginVertical: 10,
},

});
