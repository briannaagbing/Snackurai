import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import styles from '../Styles/RecipeDetailStyles';

const RecipeDetail = ({ route, navigation }) => {
    const { recipe } = route.params;
    const imageSource = typeof recipe.image === 'string' ? { uri: recipe.image } : recipe.image;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backButton}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Recipe Details</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Image source={imageSource} style={styles.recipeImage} />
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
