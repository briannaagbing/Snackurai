import React from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoriesStyles } from '../Styles/CategoriesStyles';
import Navbar from '../Components/Navbar';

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

            <Navbar navigation={navigation} />
        </SafeAreaView>
    );
};

export default Categories;

// array of categories
const categories = [
    { id: '1', name: '🍳 Breakfast Recipes', screen: 'Breakfast' },
    { id: '2', name: '🍚 Rice Bowl Recipes', screen: 'RiceBowl' },
    { id: '3', name: '🍜 Ramen Recipes', screen: 'Ramen' },
    { id: '4', name: '🍘 Quick Snacks Recipes', screen: 'QuickSnacks' },
    { id: '5', name: '🍤 Side Dishes Recipes', screen: 'SideDishes' },
    { id: '6', name: '🍰 Dessert Recipes', screen: 'Desserts' },
    { id: '7', name: '🍵 Drinks Recipes', screen: 'Drinks' },
];