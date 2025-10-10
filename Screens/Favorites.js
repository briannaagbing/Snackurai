import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    Alert,
    Modal,
    TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Navbar from '../Components/Navbar';
import { FavoriteStyles } from '../Styles/FavoriteStyles';

const Favorites = ({ navigation }) => {
    const [favorites, setFavorites] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [noteText, setNoteText] = useState('');
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        try {
            const storedFavorites = await AsyncStorage.getItem('favorites');
            if (storedFavorites) {
                const parsed = JSON.parse(storedFavorites);
                const withNotes = parsed.map(item => ({
                    ...item,
                    note: item.note || '',
                }));
                setFavorites(withNotes);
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

    const saveNote = async () => {
        const updatedFavorites = favorites.map(fav => {
            if (fav.uniqueId === selectedRecipe.uniqueId) {
                return { ...fav, note: noteText };
            }
            return fav;
        });
        setFavorites(updatedFavorites);
        await AsyncStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        setModalVisible(false);
    };

    const removeNote = async () => {
        const updatedFavorites = favorites.map(fav => {
            if (fav.uniqueId === selectedRecipe.uniqueId) {
                return { ...fav, note: '' };
            }
            return fav;
        });
        setFavorites(updatedFavorites);
        await AsyncStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        setModalVisible(false);
    };

    const renderRecipe = ({ item }) => (
        <View style={FavoriteStyles.card}>
            <TouchableOpacity
                onPress={() => navigation.navigate('RecipeDetail', {
                    recipe: item,
                    category: item.uniqueId.split('-')[0]
                })}
            >
                <Image source={item.images[0]} style={FavoriteStyles.recipeImage} />
                <Text style={FavoriteStyles.recipeTitle}>{item.name}</Text>
            </TouchableOpacity>

            {item.note ? (
                <Text style={{ marginTop: 5, fontStyle: 'italic', color: '#555' }}>
                    Note: {item.note}
                </Text>
            ) : null}

            <TouchableOpacity
                onPress={() => {
                    setSelectedRecipe(item);
                    setNoteText(item.note || '');
                    setModalVisible(true);
                }}
                style={FavoriteStyles.noteButton}
            >
                <Text style={FavoriteStyles.noteButtonText}>
                    {item.note ? 'Edit Note ✏️' : 'Add Note 📝'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => removeFavorite(item.uniqueId)}
                style={FavoriteStyles.removeButton}
            >
                <Text style={FavoriteStyles.removeButtonText}>
                    Remove ❌
                </Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={FavoriteStyles.container}>
            <View style={FavoriteStyles.headerContainer}>
                <Text style={FavoriteStyles.headerEmoji}>❤️</Text>
                <Text style={FavoriteStyles.headerTitle}>Favorites</Text>
                <Text style={FavoriteStyles.headerSubtitle}>Your Saved Recipes</Text>
            </View>

            {favorites.length === 0 ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 18, color: '#666' }}>
                        No favorites yet. Add some from recipe details!
                    </Text>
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

            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={FavoriteStyles.modalBackdrop}>
                    <View style={FavoriteStyles.modalContainer}>
                        <Text style={FavoriteStyles.modalTitle}>
                            Add a Note 📝
                        </Text>

                        <TextInput
                            value={noteText}
                            onChangeText={setNoteText}
                            placeholder="Enter your thoughts here..."
                            multiline
                            placeholderTextColor="#A88F8F"
                            style={FavoriteStyles.modalInput}
                        />

                        <TouchableOpacity onPress={saveNote} style={FavoriteStyles.modalSave}>
                            <Text style={FavoriteStyles.modalButtonText}>Save Note</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setModalVisible(false)} style={FavoriteStyles.modalCancel}>
                            <Text style={FavoriteStyles.modalButtonText}>Cancel</Text>
                        </TouchableOpacity>

                        {noteText !== '' && (
                            <TouchableOpacity onPress={removeNote} style={FavoriteStyles.modalRemove}>
                                <Text style={FavoriteStyles.modalButtonText}>Remove Note</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

export default Favorites;