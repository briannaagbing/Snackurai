import React from 'react';
import { View, Text, FlatList, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import styles from '../Styles/BreakfastStyles';

const recipes = [
    {
        id: '1',
        name: '🍲 Miso Soup',
        time: '15 minutes',
        servings: '2',
        image: { uri: 'https://www.justonecookbook.com/wp-content/uploads/2022/06/Miso-Soup-8271-II.jpg' },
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
        name: '🥕 Kenchin Jiru (Vegetable Soup)',
        time: '35 minutes',
        servings: '2–3',
        image: { uri: 'https://www.justonecookbook.com/wp-content/uploads/2020/11/Kenchinjiru-0997-III.jpg' },
        ingredients: [
            '1 tbsp sesame oil',
            '1/2 block firm tofu (crumbled)',
            '1 carrot (sliced thin)',
            '1/2 daikon radish (sliced)',
            '1 potato (peeled and cubed)',
            '2–3 shiitake mushrooms (sliced)',
            '4 cups dashi stock',
            '2 tbsp soy sauce',
            '1 tbsp mirin',
            'Salt, to taste',
        ],
        steps: [
            'Heat sesame oil in a pot over medium heat.',
            'Add tofu and stir-fry lightly until golden.',
            'Add carrot, daikon, potato, and mushrooms; sauté for 3–4 minutes.',
            'Pour in dashi and bring to a gentle boil.',
            'Reduce to a simmer for 15–20 minutes until vegetables are tender.',
            'Add soy sauce and mirin, then serve hot.',
        ],
    },
    {
        id: '3',
        name: '🍚 Tamago Kake Gohan (Egg Over Rice)',
        time: '3–5 minutes',
        servings: '1',
        image: { uri: 'https://www.justonecookbook.com/wp-content/uploads/2024/04/Tamago-Kake-Gohan-Japanese-Egg-on-Rice-2613-II-1024x1536.jpg' },
        ingredients: [
            '1 hot bowl of cooked Japanese rice',
            '1 fresh egg',
            '1 teaspoon soy sauce',
            'Optional: chopped green onions or sesame seeds',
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
        image: { uri: 'https://sudachirecipes.com/wp-content/uploads/2022/08/salmon-shiozake-thumbnail.jpg' },
        ingredients: [
            '1 salmon fillet (skin-on)',
            '1/2 teaspoon sea salt',
            'Lemon wedge (optional)',
        ],
        steps: [
            'Pat the salmon dry and sprinkle salt evenly on both sides.',
            'Let it rest for 10–15 minutes.',
            'Grill or pan-fry on medium heat, skin side first, until golden and crisp (about 3–4 minutes per side).',
            'Serve with a lemon wedge and rice or miso soup.',
        ],
    },
    {
        id: '5',
        name: '🍠 Sweet Potato (Yaki Imo)',
        time: '60–75 minutes',
        servings: '1',
        image: { uri: 'https://www.justonecookbook.com/wp-content/uploads/2021/11/Baked-Japanese-Sweet-Potatoes-4369-II.jpg' },
        ingredients: [
            '1 Japanese sweet potato (Satsumaimo preferred)',
            'Optional: butter or honey',
        ],
        steps: [
            'Wash the sweet potato thoroughly (no need to peel).',
            'Bake in the oven or toaster oven at 190°C (375°F) for 45–60 minutes, turning halfway.',
            'Once soft and caramelized, slice open and top with butter or honey if desired.',
            'Enjoy warm.',
        ],
    },
];

const Breakfast = ({ navigation }) => {
const renderRecipe = ({ item }) => (
    <View style={styles.card}>
        <Text style={styles.recipeTitle}>{item.name}</Text>
        <Text style={styles.meta}>⏱ {item.time}   🍽 Servings: {item.servings}</Text>

        <Image source={item.image} style={styles.recipeImage} />

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Ingredients:</Text>
        {item.ingredients.map((ingredient, index) => (
            <Text key={index} style={styles.textItem}>• {ingredient}</Text>
        ))}

        <View style={styles.separator} />

        <Text style={styles.sectionTitle}>Steps:</Text>
        {item.steps.map((step, index) => (
            <Text key={index} style={styles.textItem}>{index + 1}. {step}</Text>
        ))}
    </View>
);


    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerEmoji}>🍳</Text>
                <Text style={styles.headerTitle}>Breakfast Recipes</Text>
                <Text style={styles.headerSubtitle}>Start your day with Japanese classics ☀️</Text>
            </View>


            <FlatList
                data={recipes}
                renderItem={renderRecipe}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
            />

            <View style={styles.navbar}>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Text style={styles.navEmoji}>🏠</Text>
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Categories')}
                >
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

export default Breakfast;
