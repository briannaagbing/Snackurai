import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    SafeAreaView,
    TouchableOpacity,
    ScrollView,
} from 'react-native';

const recipes = [
    {
        id: '1',
        name: '🥢 Gyudon (Japanese Beef Rice Bowl)',
        time: '25–30 minutes',
        servings: '2',
        image: 'https://www.justonecookbook.com/wp-content/uploads/2024/11/Gyudon-7476-II-1024x1536.jpg',
        ingredients: [
            '200 g thinly sliced beef (ribeye or chuck, sukiyaki cut)',
            '1 small onion (thinly sliced)',
            '1/2 cup dashi stock (or water + 1/2 tsp dashi powder)',
            '2 tbsp soy sauce',
            '2 tbsp mirin',
            '1 tbsp sake',
            '1 tbsp sugar',
            '2 bowls cooked Japanese rice',
            'Pickled red ginger & green onions (for topping)',
        ],
        steps: [
            'Slice onion thinly and set aside.',
            'In a pan, combine dashi, soy sauce, mirin, sake, and sugar.',
            'Bring to a gentle boil and add onions. Simmer 5–7 minutes until soft.',
            'Add beef and simmer until cooked and tender.',
            'Serve hot over steamed rice, topped with ginger and green onions.',
        ],
    },
    {
        id: '2',
        name: '🍗 Oyakodon (Chicken and Egg Rice Bowl)',
        time: '20–25 minutes',
        servings: '2',
        image: 'https://images.unsplash.com/photo-1604328698692-df3e96b9eb1b',
        ingredients: [
            '1 chicken thigh (cut bite-sized)',
            '1/2 onion (thinly sliced)',
            '2 large eggs',
            '1/2 cup dashi stock',
            '2 tbsp soy sauce',
            '2 tbsp mirin',
            '1 tbsp sake',
            '1 tsp sugar',
            '2 bowls steamed rice',
            'Green onions for garnish',
        ],
        steps: [
            'Simmer dashi, soy sauce, mirin, sake, and sugar in a small pan.',
            'Add onion and cook 3–4 minutes until soft.',
            'Add chicken and simmer until cooked.',
            'Lightly beat eggs and pour 2/3 over the chicken. Cover 1–2 min.',
            'Add remaining egg, cover again for 30 sec, then pour over rice.',
        ],
    },
    {
        id: '3',
        name: '🐷 Katsudon (Pork Cutlet Bowl)',
        time: '30–35 minutes',
        servings: '2',
        image: 'https://images.unsplash.com/photo-1598511723985-4e2e0f6b8ff1',
        ingredients: [
            '1 pork loin (150–200 g)',
            'Salt & pepper',
            'Flour, beaten egg, panko (for coating)',
            'Oil for frying',
            '1/2 onion (sliced)',
            '1/2 cup dashi stock',
            '2 tbsp soy sauce',
            '1 tbsp mirin',
            '1 tbsp sake',
            '1 tsp sugar',
            '2 eggs (lightly beaten)',
        ],
        steps: [
            'Season pork, coat in flour, egg, and panko. Fry until golden.',
            'Simmer onion with dashi, soy sauce, mirin, sake, and sugar.',
            'Place tonkatsu on top, pour beaten eggs over, and cover 1–2 min.',
            'Serve over rice with green onions or mitsuba.',
        ],
    },
    {
        id: '4',
        name: '🐟 Salmon Donburi (Sake Don)',
        time: '15–20 minutes',
        servings: '1–2',
        image: 'https://images.unsplash.com/photo-1589308078055-10de6ba2a7a0',
        ingredients: [
            '1 cup cooked sushi rice',
            '100 g salmon (grilled or sashimi-grade)',
            '1/2 sheet nori (shredded)',
            '1 tsp soy sauce',
            '1/2 tsp sesame oil',
            'Avocado or cucumber (optional)',
        ],
        steps: [
            'Place rice in a bowl and sprinkle nori.',
            'Arrange salmon slices on top.',
            'Drizzle soy sauce and sesame oil.',
            'Add avocado or cucumber if desired.',
            'Serve with wasabi and pickled ginger.',
        ],
    },
    {
        id: '5',
        name: '🐙 Takoyaki Don (Octopus Rice Bowl)',
        time: '25–30 minutes',
        servings: '2',
        image: 'https://images.unsplash.com/photo-1623060168224-9c631d9b28c5',
        ingredients: [
            '6–8 takoyaki pieces',
            '2 bowls steamed rice',
            '2 tbsp takoyaki sauce',
            '1 tbsp Japanese mayo',
            'Nori strips & bonito flakes',
            'Green onions & pickled ginger (optional)',
        ],
        steps: [
            'Warm rice and place in bowls.',
            'Reheat takoyaki until crisp outside.',
            'Arrange on rice and drizzle with sauce and mayo.',
            'Top with bonito flakes, nori, and green onions.',
        ],
    },
];

const Ricebowl = ({ navigation }) => {
    const renderRecipe = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.recipeTitle}>{item.name}</Text>
            <Text style={styles.meta}>
                ⏱ {item.time}   🍽 Servings: {item.servings}
            </Text>

            <Image source={{ uri: item.image }} style={styles.recipeImage} />

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Ingredients:</Text>
            {item.ingredients.map((ingredient, index) => (
                <Text key={index} style={styles.textItem}>• {ingredient}</Text>
            ))}

            <View style={styles.spacer} />

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Steps:</Text>
            {item.steps.map((step, index) => (
                <Text key={index} style={styles.textItem}>{index + 1}. {step}</Text>
            ))}
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerEmoji}>🍚</Text>
                <Text style={styles.headerTitle}>Rice Bowl Recipes</Text>
                <Text style={styles.headerSubtitle}>Comforting Japanese Donburi dishes 🍱</Text>
            </View>

            <FlatList
                data={recipes}
                renderItem={renderRecipe}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
            />

            {/* Bottom Navbar */}
            <View style={styles.navbar}>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
                    <Text style={styles.navEmoji}>🏠</Text>
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Categories')}>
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

export default Ricebowl;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
    },
    headerContainer: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 10,
    },
    headerEmoji: {
        fontSize: 36,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#B04646',
        marginTop: 5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#7A3E3E',
        marginTop: 4,
    },
    card: {
        backgroundColor: '#FFF7F7',
        borderRadius: 18,
        padding: 18,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 4,
        elevation: 3,
    },
    recipeTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#B04646',
        marginBottom: 6,
    },
    meta: {
        fontSize: 13,
        color: '#7A3E3E',
        marginBottom: 12,
    },
    recipeImage: {
        width: '100%',
        height: 400,
        borderRadius: 16,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#B04646',
        marginTop: 10,
        marginBottom: 6,
    },
    textItem: {
        fontSize: 14,
        color: '#333',
        marginLeft: 8,
        marginBottom: 2,
        lineHeight: 20,
    },
    divider: {
        borderBottomColor: '#E5B4B4',
        borderBottomWidth: 1,
        marginVertical: 8,
    },
    spacer: {
        height: 12,
    },
    navbar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#B04646',
        height: 70,
        borderTopWidth: 0.5,
        borderTopColor: '#FFFFFF',
    },
    navItem: {
        alignItems: 'center',
    },
    navEmoji: {
        fontSize: 20,
        color: '#FFFFFF',
    },
    navText: {
        color: '#FFFFFF',
        fontSize: 12,
        marginTop: 2,
    },
});
