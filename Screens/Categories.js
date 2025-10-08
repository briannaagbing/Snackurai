import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    SafeAreaView,
} from 'react-native';

const categories = [
    { id: '1', name: 'BREAKFAST RECIPES' },
    { id: '2', name: 'RICE BOWL RECIPES' },
    { id: '3', name: 'RAMEN RECIPES' },
    { id: '4', name: 'QUICK SNACKS RECIPES' },
    { id: '5', name: 'SIDE DISHES RECIPES' },
    { id: '6', name: 'DESSERT RECIPES' },
    { id: '7', name: 'DRINKS RECIPES' },
];

const Categories = ({ navigation }) => {
    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Title */}
            <Text style={styles.title}>Categories</Text>

            {/* Categories Grid */}
            <FlatList
                data={categories}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={{ paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
            />

            {/* Bottom Navigation */}
            <View style={styles.navbar}>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Text style={styles.navEmoji}>🏠</Text>
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navEmoji}>🍱</Text>
                    <Text style={styles.navText}>Categories</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navEmoji}>❤️</Text>
                    <Text style={styles.navText}>Favorites</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navEmoji}>🔖</Text>
                    <Text style={styles.navText}>Saved</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default Categories;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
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
        marginVertical: 20,
        textAlign: 'center',
    },
    row: {
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    card: {
        backgroundColor: '#B04646',
        borderRadius: 16,
        paddingVertical: 30,
        paddingHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        flex: 1,
        marginHorizontal: 4,
    },
    name: {
        color: '#FFFFFF',
        fontSize: 14,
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
