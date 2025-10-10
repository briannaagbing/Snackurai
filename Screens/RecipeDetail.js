import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, SafeAreaView, Dimensions, TouchableOpacity } from 'react-native';
import styles from '../Styles/RecipeDetailStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';

const RecipeDetail = ({ route }) => {
    const { recipe, category } = route.params;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFavorited, setIsFavorited] = useState(false);
    const { width } = Dimensions.get('window');
    const images = recipe.images || [];

    const handleScroll = (event) => {
        const index = Math.round(event.nativeEvent.contentOffset.x / (width - 48));
        setCurrentIndex(index);
    };

    useEffect(() => {
        const checkFavorite = async () => {
            try {
                const favorites = await AsyncStorage.getItem('favorites');
                const parsed = favorites ? JSON.parse(favorites) : [];
                const uniqueId = `${category}-${recipe.name}`;
                setIsFavorited(parsed.some(fav => fav.uniqueId === uniqueId));
            } catch (error) {
                console.error('Error checking favorite:', error);
            }
        };
        if (category) checkFavorite();
    }, [category, recipe.name]);

    const toggleFavorite = async () => {
        try {
            const favorites = await AsyncStorage.getItem('favorites');
            let parsed = favorites ? JSON.parse(favorites) : [];
            const uniqueId = `${category}-${recipe.name}`;
            if (isFavorited) {
                parsed = parsed.filter(fav => fav.uniqueId !== uniqueId);
            } else {
                parsed.push({ ...recipe, uniqueId });
            }
            await AsyncStorage.setItem('favorites', JSON.stringify(parsed));
            setIsFavorited(!isFavorited);
        } catch (error) {
            console.error('Error toggling favorite:', error);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <ScrollView
                    horizontal
                    pagingEnabled={false}
                    showsHorizontalScrollIndicator={false}
                    onScroll={handleScroll}
                    scrollEventThrottle={16}
                    style={[styles.imageContainer, { width }]}
                    contentContainerStyle={styles.imageScrollContent}
                    snapToInterval={width - 48}
                    decelerationRate="fast"
                >
                    {images.map((img, index) => (
                        <View key={index} style={styles.imageWrapper}>
                            <Image
                                source={img}
                                style={[styles.recipeImage, { width: width - 60 }]}
                            />
                        </View>
                    ))}
                </ScrollView>

                {images.length > 1 && (
                    <View style={styles.indicatorContainer}>
                        {images.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.dot,
                                    { backgroundColor: index === currentIndex ? '#B04646' : '#ccc' }
                                ]}
                            />
                        ))}
                    </View>
                )}

                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={styles.recipeTitle}>{recipe.name}</Text>
                    <TouchableOpacity onPress={toggleFavorite} style={{ marginLeft: 10 }}>
                        <Text style={styles.favoriteButton}>{isFavorited ? '❤️' : '🤍'}</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.meta}>
                    ⏱ {(() => {
                        if (recipe.time) return recipe.time;
                        if (recipe.prepTime && recipe.cookTime) return `${recipe.prepTime} Prep, ${recipe.cookTime} Cook`;
                        if (recipe.prepTime && recipe.chillTime) return `${recipe.prepTime} Prep, ${recipe.chillTime} Chill`;
                        return 'Time not specified';
                    })()}   🍽 Servings: {recipe.servings}
                </Text>

                {recipe.description && (
                    <>
                        <Text style={styles.description}>{recipe.description}</Text>
                        <View style={styles.divider} />
                    </>
                )}

                <Text style={styles.sectionTitle}>Ingredients:</Text>
                {recipe.ingredients.map((ingredient, index) => (
                    <Text key={index} style={styles.textItem}>• {ingredient}</Text>
                ))}

                <View style={styles.spacer} />
                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>Steps:</Text>
                {recipe.steps.map((step, index) => (
                    <Text key={index} style={styles.textItem}>{index + 1}. {step}</Text>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
};

export default RecipeDetail;
