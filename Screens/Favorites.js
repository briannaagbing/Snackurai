import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Navbar from '../Components/Navbar';
import styles from '../Styles/RecipeStyles';

const Favorites = ({ navigation }) => {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        try {
            const storedFavorites = await AsyncStorage.getItem('favorites');
            if (storedFavorites) {
                setFavorites(JSON.parse(storedFavorites));
            }
        } catch (error) {
            console.error('Error loading favorites:', error);
        }
    };

    const removeFavorite = async (uniqueId) => {
        try {
            const updatedFavorites = favorites.filter(item => item.uniqueId !== uniqueId);
            setFavorites(updatedFavorites);
            await AsyncStorage.setItem('favorites', JSON.stringify(updatedFavorites));
            Alert.alert('Removed', 'Recipe removed from favorites.');
        } catch (error) {
            console.error('Error removing favorite:', error);
        }
    };

    const renderRecipe = ({ item }) => (
        <View style={styles.card}>
            <TouchableOpacity onPress={() => navigation.navigate('RecipeDetail', { recipe: item, category: item.uniqueId.split('-')[0] })}>
                <Image source={item.images[0]} style={styles.recipeImage} />
                <Text style={styles.recipeTitle}>{item.name}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeFavorite(item.uniqueId)} style={{ marginTop: 10, backgroundColor: '#ff6b6b', padding: 5, borderRadius: 5 }}>
                <Text style={{ color: 'white', textAlign: 'center' }}>Remove</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerEmoji}>❤️</Text>
                <Text style={styles.headerTitle}>Favorites</Text>
                <Text style={styles.headerSubtitle}>Your Saved Recipes</Text>
            </View>

            {favorites.length === 0 ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 18, color: '#666' }}>No favorites yet. Add some from recipe details!</Text>
                </View>
            ) : (
                <FlatList
                    data={favorites}
                    renderItem={renderRecipe}
                    keyExtractor={(item) => item.uniqueId}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100 }}
                />
            )}

            <Navbar navigation={navigation} />
        </SafeAreaView>
    );
};

export default Favorites;