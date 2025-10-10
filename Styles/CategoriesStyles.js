import { StyleSheet } from 'react-native';

export const CategoriesStyles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        paddingVertical: 25,
        paddingHorizontal: 16,
        alignItems: 'center',
    },
    title: {
        color: '#B04646',
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 4,
    },
    subtitle: {
        color: '#7A3E3E',
        fontSize: 14,
        textAlign: 'center',
    },
    listContainer: {
        padding: 16,
        paddingBottom: 100,
    },
    categoryCard: {
        backgroundColor: '#B04646',
        borderRadius: 16,
        paddingVertical: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
    },
    categoryText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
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
