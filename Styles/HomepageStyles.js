import { StyleSheet } from "react-native";

export const HomepageStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 100,
        paddingTop: 20,
    },
    header: {
        backgroundColor: '#B04646',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 20,
        paddingHorizontal: 20,
        width: '100%',
    },
    headerIcon: {
        fontSize: 22,
        color: '#FFFFFF',
    },
    title: {
        color: '#B04646',
        fontSize: 22,
        fontWeight: '700',
        marginTop: 20,
    },
    subtitle: {
        color: '#7A3E3E',
        fontSize: 14,
        marginBottom: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 10,
    },
    sectionTitle: {
        color: '#B04646',
        fontSize: 18,
        fontWeight: '600',
    },
    seeAll: {
        color: '#B04646',
        fontSize: 14,
        fontWeight: '500',
    },
    categoryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    categoryCard: {
        backgroundColor: '#B04646',
        borderRadius: 16,
        paddingVertical: 30,
        flex: 1,
        alignItems: 'center',
        margin: 4,
    },
    categoryText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    featuredCard: {
        backgroundColor: '#B04646',
        borderRadius: 16,
        paddingVertical: 30,
        paddingHorizontal: 20,
        marginTop: 10,
    },
    featuredText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 14,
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
    },
});
