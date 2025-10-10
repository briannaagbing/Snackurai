import React from 'react';
import { View, Text,FlatList, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import styles from '../Styles/SideDishesStyles';

const recipes = [
    {
        id: '1',
        name: '🥩 Gyudon (Japanese Beef Rice Bowl)',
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
        image: 'https://www.justonecookbook.com/wp-content/uploads/2022/10/Oyakodon-0595-II-1024x1536.jpg',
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
        image: 'https://www.justonecookbook.com/wp-content/uploads/2025/02/Katsudon-Pork-Cutlet-Rice-Bowl-0402-II-1024x1536.jpg',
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
        image: 'https://sudachirecipes.com/wp-content/uploads/2020/01/salmon-sashimi-bowl-sq.jpg',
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
        name: '🍆 Soy-Glazed Eggplant Donburi',
        time: '30 minutes',
        servings: '2',
        image: 'https://www.justonecookbook.com/wp-content/uploads/2020/04/Soy-Glazed-Eggplant-Donburi-0772-I.jpg',
        ingredients: [
            '2 medium Japanese or Chinese eggplants (or 1 large globe eggplant)',
            '2 tbsp vegetable oil (or sesame oil for more flavor)',
            'Salt (to taste)',
            '2 tbsp soy sauce',
            '1 tbsp mirin (or 1 tbsp honey + 1 tsp rice vinegar as a substitute)',
            '1 tbsp sake (optional; or replace with water)',
            '1 tsp sugar',
            '1 tsp grated ginger (optional)',
            '1 tsp cornstarch mixed with 2 tsp water (optional, for thickening)',
            '2 cups cooked Japanese rice',
            '1 green onion, finely sliced',
            '1 tsp sesame seeds',
            'Optional: pickled ginger or nori strips for garnish',
        ],
        steps: [
            'Cut eggplants into bite-sized wedges or half-moon slices. Lightly salt and let sit for 5 minutes, then pat dry.',
            'In a small bowl, mix soy sauce, mirin, sake, sugar, and grated ginger. Add cornstarch slurry if you prefer a thicker glaze.',
            'Heat oil in a skillet over medium-high heat. Cook the eggplant for 5–7 minutes, turning until tender and golden.',
            'Pour the soy glaze over the eggplant and stir until coated and slightly thickened (1–2 minutes).',
            'Serve over warm rice. Garnish with green onions, sesame seeds, and optional pickled ginger or nori strips.',
            'Enjoy warm and savory!',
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