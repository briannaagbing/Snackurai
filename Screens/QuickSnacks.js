import React from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Navbar from '../Components/Navbar';
import recipes from '../Components/recipes';
import styles from '../Styles/RecipeStyles';

const QuickSnacks = ({ navigation }) => {
    const renderRecipe = ({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}>
            <Image source={item.images[0]} style={styles.recipeImage} />
            <Text style={styles.recipeTitle}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerEmoji}>🍢</Text>
                <Text style={styles.headerTitle}>Quick Japanese Snacks</Text>
                <Text style={styles.headerSubtitle}>Delicious street food & comfort bites 🍙</Text>
            </View>

            <FlatList
                data={recipes.quickSnacks}
                renderItem={renderRecipe}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
            />

            <Navbar navigation={navigation} />
        </SafeAreaView>
    );
};

export default QuickSnacks;