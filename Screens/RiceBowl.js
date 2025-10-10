import React from 'react';
import { View, Text, FlatList, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import styles from '../Styles/RecipeStyles';
import Navbar from '../Components/Navbar';
import recipes from '../Components/recipes';



const Ricebowl = ({ navigation }) => {
    const renderRecipe = ({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}>
            <Image source={item.images[0]} style={styles.recipeImage} />
            <Text style={styles.recipeTitle}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerEmoji}>🍚</Text>
                <Text style={styles.headerTitle}>Rice Bowl Recipes</Text>
                <Text style={styles.headerSubtitle}>Comforting Japanese Donburi dishes 🍱</Text>
            </View>

            <FlatList
                data={recipes.riceBowls}
                renderItem={renderRecipe}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
            />

            <Navbar navigation={navigation} />
        </SafeAreaView>
    );
};

export default Ricebowl;