import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from '../Styles/RecipeStyles';

const recipes = [
    {
        id: '1',
        name: '🍲 Miso Soup',
        time: '15 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2022/06/Miso-Soup-8271-II.jpg' },
            { uri: 'https://cdn.prod.website-files.com/654369dcffba1c0eb478187e/6744c11ba2a596d59e1457d3_IMG_1917.jpeg' },
            { uri: 'https://int.japanesetaste.com/cdn/shop/articles/mixed-miso-soup-recipe-japanese-taste.jpg?v=1737982159&width=5760' }
        ],
        description: 'A traditional Japanese soup made with dashi stock and miso paste, often served as a side dish in meals.',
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
        name: '🥕 Kenchin Jiru',
        time: '35 minutes',
        servings: '2–3',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2020/11/Kenchinjiru-0997-III.jpg' },
            { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSftsV2geAwoJPDJRYtjq4GuDls_keCwuv2wA&s' },
            { uri: 'https://cookingwithdog.com/wp-content/uploads/2024/04/kenchin-jiru-00.jpg' }
        ],
        description: 'A hearty Japanese vegetable soup made with tofu and a variety of root vegetables, perfect for a nutritious breakfast.',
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
        name: '🍚 Tamago Kake Gohan',
        time: '3–5 minutes',
        servings: '1',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2024/04/Tamago-Kake-Gohan-Japanese-Egg-on-Rice-2613-II-1024x1536.jpg' },
            { uri: 'https://www.seriouseats.com/thmb/q8lfl3Hvjn1moUygKMQ2ySQsNWw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__serious_eats__seriouseats.com__recipes__images__2016__04__20140416-tamago-kake-gohan-recipe-14-e339a32c00a749a69c8734671068dbdf.jpg' },
            { uri: 'https://asianinspirations.com.au/wp-content/uploads/2020/04/R02522_Egg_on_Rice.jpg' }
        ],
        description: 'A simple and comforting Japanese breakfast dish consisting of a raw egg mixed with hot rice and soy sauce.',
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
        name: '🐟 Shiozake',
        time: '25–30 minutes',
        servings: '1',
        images: [
            { uri: 'https://sudachirecipes.com/wp-content/uploads/2022/08/salmon-shiozake-thumbnail.jpg' },
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2022/03/Shiozake-Japanese-Salted-Salmon-7127-I-500x500.jpg' },
            { uri: 'https://www.chopstickchronicles.com/wp-content/uploads/2016/10/Shiozake_-2-e1572672946735-1024x786.jpg' }
        ],
        description: 'A classic Japanese breakfast item featuring lightly salted and grilled salmon, often served with rice and miso soup.',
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
        name: '🍠 Yaki Imo',
        time: '60–75 minutes',
        servings: '1',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2021/11/Baked-Japanese-Sweet-Potatoes-4369-II.jpg' },
            { uri: 'https://int.japanesetaste.com/cdn/shop/articles/how-to-make-yaki-imo-baked-japanese-sweet-potato-japanese-taste.jpg?v=1737982163&width=5760' },
            { uri: 'https://chefjacooks.com/wp-content/uploads/2021/12/yakiimo-1.jpg' }
        ],
        description: 'A simple and healthy Japanese breakfast option, featuring whole roasted sweet potatoes with a naturally sweet flavor.',   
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
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}>
        <Image source={item.images[0]} style={styles.recipeImage} />
        <Text style={styles.recipeTitle}>{item.name}</Text>
    </TouchableOpacity>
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
                    <Text style={styles.navEmoji}>➕</Text>
                    <Text style={styles.navText}>Add Recipe</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Favorites')}>
                    <Text style={styles.navEmoji}>❤️</Text>
                    <Text style={styles.navText}>Favorites</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default Breakfast;
