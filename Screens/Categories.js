import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, } from 'react-native';
import styles from '../Styles/CategoriesStyles';

const categories = [
    { id: '1', name: '🍳 Breakfast Recipes ', screen: 'Breakfast' },
    { id: '2', name: '🍚 Rice Bowl Recipes', screen: 'RiceBowl' },
    { id: '3', name: '🍜 Ramen Recipes', screen: 'Ramen' },
    { id: '4', name: '🍘 Quick Snacks Recipes', screen: 'QuickSnacks' },
    { id: '5', name: '🍤 Side Dishes Recipes', screen: 'SideDishes'},
    { id: '6', name: '🍰 Dessert Recipes', screen: 'Desserts' },
    { id: '7', name: '🍵 Drinks Recipes', screen: 'Drinks' },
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