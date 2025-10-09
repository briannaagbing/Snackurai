import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, ScrollView, SafeAreaView } from 'react-native';

const recipes = [
    {
        id: '1',
        name: '🍲 Miso Soup',
        time: '15 minutes',
        servings: '2',
        images: [
            'https://images.unsplash.com/photo-1606788075761-18686a6ec7b9',
            'https://images.unsplash.com/photo-1606813902860-0e6e1dfb9c47',
        ],
        ingredients: [
            '2 cups (480 ml) dashi (Japanese soup stock)',
            '2–3 tablespoons miso paste (white or red)',
            '1/2 block tofu (cubed)',
            '1 sheet wakame seaweed (rehydrated)',
            '1 green onion (sliced)',
        ],
        steps: [
            'Heat dashi in a small pot over medium heat.',
            'Add tofu and wakame, and simmer gently for 2–3 minutes.',
            'Turn the heat to low (do not boil).',
            'Dissolve miso paste in a ladle with some hot broth, then stir it back into the pot.',
            'Warm gently for 1–2 minutes, then turn off the heat.',
            'Serve immediately with green onions sprinkled on top.',
        ],
    },
    {
        id: '2',
        name: '🥕 Kenchin Jiru (Japanese Vegetable Soup)',
        time: '35 minutes',
        servings: '2–3',
        images: [
            'https://images.unsplash.com/photo-1587398412138-681d7b3a8e7e',
            'https://images.unsplash.com/photo-1617196034796-73f8d7e9e79a',
        ],
        ingredients: [
            '1 tablespoon sesame oil',
            '1/2 block firm tofu (crumbled)',
            '1 carrot (sliced thin)',
            '1/2 daikon radish (sliced or matchsticks)',
            '1 potato (peeled and cubed)',
            '1/2 burdock root (optional)',
            '2–3 shiitake mushrooms (sliced)',
            '4 cups (1 L) dashi stock',
            '2 tablespoons soy sauce',
            '1 tablespoon mirin (optional)',
            'Salt, to taste',
            'Green onions, for garnish',
        ],
        steps: [
            'Heat sesame oil in a pot over medium heat.',
            'Add tofu and stir-fry lightly until golden.',
            'Add carrot, daikon, potato, burdock, and mushrooms; sauté 3–4 minutes.',
            'Pour in dashi stock and bring to a gentle boil.',
            'Reduce to a simmer and cook 15–20 minutes, until vegetables are tender.',
            'Add soy sauce, mirin, and salt to taste.',
            'Serve hot, topped with green onions.',
        ],
    },
    {
        id: '3',
        name: '🍚 Tamago Kake Gohan (Egg Over Rice)',
        time: '3–5 minutes',
        servings: '1',
        images: [
            'https://images.unsplash.com/photo-1590080875831-9c9dbffb13f7',
            'https://images.unsplash.com/photo-1633158829582-1a17f28ad61a',
        ],
        ingredients: [
            '1 hot bowl of cooked Japanese rice',
            '1 fresh egg',
            '1 teaspoon soy sauce',
            'Optional: chopped green onions, sesame seeds, or nori strips',
        ],
        steps: [
            'Crack the egg into a small bowl.',
            'Add soy sauce and whisk lightly.',
            'Pour the egg mixture over hot rice (the heat will gently cook the egg).',
            'Stir well until rice becomes creamy.',
            'Add toppings if desired and enjoy immediately.',
        ],
    },
    {
        id: '4',
        name: '🐟 Grilled Salmon (Shiozake)',
        time: '25–30 minutes',
        servings: '1',
        images: [
            'https://images.unsplash.com/photo-1562967916-eb82221dfb36',
            'https://images.unsplash.com/photo-1617196034974-3a5d8dc6d6ea',
        ],
        ingredients: [
            '1 salmon fillet (skin-on)',
            '1/2 teaspoon sea salt',
            'Lemon wedge (optional)',
        ],
        steps: [
            'Pat the salmon dry and sprinkle salt evenly on both sides.',
            'Let it rest for 10–15 minutes.',
            'Grill or pan-fry on medium heat, skin side first, until golden and crisp (3–4 minutes per side).',
            'Serve with a lemon wedge and rice or miso soup.',
        ],
    },
    {
        id: '5',
        name: '🍠 Sweet Potato (Yaki Imo)',
        time: '60–75 minutes',
        servings: '1',
        images: [
            'https://images.unsplash.com/photo-1619158401207-8c157b9e7d4e',
            'https://images.unsplash.com/photo-1605478031600-f0f9588d3b72',
        ],
        ingredients: [
            '1 Japanese sweet potato (Satsumaimo preferred)',
            'Optional: butter or honey',
        ],
        steps: [
            'Wash the sweet potato thoroughly (no need to peel).',
            'Bake in the oven at 190°C (375°F) for 45–60 minutes, turning halfway.',
            'Once soft and caramelized, slice open and top with butter or honey if desired.',
            'Enjoy warm.',
        ],
    },
];

const Breakfast = () => {
    const renderRecipe = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.recipeTitle}>{item.name}</Text>
            <Text style={styles.meta}>⏱ {item.time}   🍽 Servings: {item.servings}</Text>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imageScroll}>
                {item.images.map((img, index) => (
                    <Image key={index} source={{ uri: img }} style={styles.recipeImage} />
                ))}
            </ScrollView>

            <Text style={styles.sectionTitle}>Ingredients:</Text>
            {item.ingredients.map((ingredient, index) => (
                <Text key={index} style={styles.textItem}>• {ingredient}</Text>
            ))}

            <Text style={styles.sectionTitle}>Steps:</Text>
            {item.steps.map((step, index) => (
                <Text key={index} style={styles.textItem}>{index + 1}. {step}</Text>
            ))}
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.header}>🍱 Breakfast Recipes</Text>

            <FlatList
                data={recipes}
                renderItem={renderRecipe}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
            />
        </SafeAreaView>
    );
};

export default Breakfast;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        paddingHorizontal: 16,
    },
    header: {
        color: '#B04646',
        fontSize: 24,
        fontWeight: '800',
        textAlign: 'center',
        marginVertical: 20,
    },
    card: {
        backgroundColor: '#FFEAEA',
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 4,
        elevation: 3,
    },
    recipeTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#B04646',
        marginBottom: 5,
    },
    meta: {
        fontSize: 13,
        color: '#7A3E3E',
        marginBottom: 10,
    },
    imageScroll: {
        marginBottom: 10,
    },
    recipeImage: {
        width: 180,
        height: 120,
        borderRadius: 12,
        marginRight: 10,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#B04646',
        marginTop: 8,
        marginBottom: 4,
    },
    textItem: {
        fontSize: 14,
        color: '#333',
        marginLeft: 8,
        marginBottom: 2,
    },
});
