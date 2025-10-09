import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, } from 'react-native';

const categories = [
    { id: '1', name: '🍳 Breakfast Recipes ', screen: 'Breakfast' },
    { id: '2', name: '🍚 Rice Bowl Recipes', screen: 'RiceBowl' },
    { id: '3', name: '🍜 Ramen Recipes' },
    { id: '4', name: '🍘 Quick Snacks Recipes' },
    { id: '5', name: '🍤 Side Dishes Recipes' },
    { id: '6', name: '🍰 Dessert Recipes' },
    { id: '7', name: '🍵 Drinks Recipes' },
];

const Categories = ({ navigation }) => {
const handlePress = (item) => {
    if (item.screen) {
        navigation.navigate(item.screen);
    }
};

    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.categoryCard} onPress={() => handlePress(item)}>
            <Text style={styles.categoryText}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Categories 🍱</Text>
                <Text style={styles.subtitle}>
                    Explore all Japanese-inspired recipes by type!
                </Text>
            </View>

            <FlatList
                data={categories}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />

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
