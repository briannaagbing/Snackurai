import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoriesStyles } from '../Styles/CategoriesStyles';

const categories = [
    { id: '1', name: '🍳 Breakfast Recipes', screen: 'Breakfast' },
    { id: '2', name: '🍚 Rice Bowl Recipes', screen: 'RiceBowl' },
    { id: '3', name: '🍜 Ramen Recipes', screen: 'Ramen' },
    { id: '4', name: '🍘 Quick Snacks Recipes', screen: 'QuickSnacks' },
    { id: '5', name: '🍤 Side Dishes Recipes', screen: 'SideDishes' },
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
        <TouchableOpacity
            style={CategoriesStyles.categoryCard}
            onPress={() => handlePress(item)}
        >
            <Text style={CategoriesStyles.categoryText}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={CategoriesStyles.container}>
            <View style={CategoriesStyles.header}>
                <Text style={CategoriesStyles.title}>Categories 🍱</Text>
                <Text style={CategoriesStyles.subtitle}>
                    Explore all Japanese-inspired recipes by type!
                </Text>
            </View>

            <FlatList
                data={categories}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={CategoriesStyles.listContainer}
                showsVerticalScrollIndicator={false}
            />

            <View style={CategoriesStyles.navbar}>
                <TouchableOpacity
                    style={CategoriesStyles.navItem}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Text style={CategoriesStyles.navEmoji}>🏠</Text>
                    <Text style={CategoriesStyles.navText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity style={CategoriesStyles.navItem}>
                    <Text style={CategoriesStyles.navEmoji}>🍱</Text>
                    <Text style={CategoriesStyles.navText}>Categories</Text>
                </TouchableOpacity>

                <TouchableOpacity style={CategoriesStyles.navItem}>
                    <Text style={CategoriesStyles.navEmoji}>➕</Text>
                    <Text style={CategoriesStyles.navText}>Add Recipe</Text>
                </TouchableOpacity>

                <TouchableOpacity style={CategoriesStyles.navItem} onPress={() => navigation.navigate('Favorites')}>
                    <Text style={CategoriesStyles.navEmoji}>❤️</Text>
                    <Text style={CategoriesStyles.navText}>Favorites</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default Categories;
