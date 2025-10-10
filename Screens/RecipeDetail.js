import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../Styles/RecipeDetailStyles';

const RecipeDetail = ({ route, navigation }) => {
    const { recipe, category } = route.params;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFavorited, setIsFavorited] = useState(false);
    const { width } = Dimensions.get('window');
    const images = recipe.images || [];

    const handleScroll = (event) => {
        const index = Math.round(event.nativeEvent.contentOffset.x / width -32);
        setCurrentIndex(index);
    };

    useEffect(() => {
        const checkFavorite = async () => {
            try {
                const favorites = await AsyncStorage.getItem('favorites');
                const parsed = favorites ? JSON.parse(favorites) : [];
                const uniqueId = `${category}-${recipe.id}`;
                setIsFavorited(parsed.some(fav => fav.uniqueId === uniqueId));
            } catch (error) {
                console.error('Error checking favorite:', error);
            }
        };
        if (category) checkFavorite();
    }, [category, recipe.id]);

    const toggleFavorite = async () => {
        try {
            const favorites = await AsyncStorage.getItem('favorites');
            let parsed = favorites ? JSON.parse(favorites) : [];
            const uniqueId = `${category}-${recipe.id}`;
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
            <View style={styles.headerContainer}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backButton}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Recipe Details</Text>
                <TouchableOpacity onPress={toggleFavorite}>
                    <Text style={styles.favoriteButton}>{isFavorited ? '❤️' : '🤍'}</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <ScrollView
                    horizontal
                    pagingEnabled={false} // 👈 disable built-in paging (it conflicts with spacing)
                    showsHorizontalScrollIndicator={false}
                    onScroll={handleScroll}
                    scrollEventThrottle={16}
                    style={[styles.imageContainer, { width }]}
                    contentContainerStyle={{
                        paddingHorizontal: 16, // equal padding left + right
                    }}
                    snapToInterval={width - 48} // 👈 snap with spacing between images
                    decelerationRate="fast"
                    >
                    {images.map((img, index) => (
                        <Image
                        key={index}
                        source={img}
                        style={[
                            styles.recipeImage,
                            {
                            width: width - 80, // slightly smaller width for visible gaps
                            marginRight: 16,   // spacing between images
                            borderRadius: 12,
                            },
                        ]}
                        />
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
                <Text style={styles.recipeTitle}>{recipe.name}</Text>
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
