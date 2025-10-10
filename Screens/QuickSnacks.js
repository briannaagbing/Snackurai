import React from 'react';
import { View, Text, FlatList, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import styles from '../Styles/RecipeStyles';

const recipes = [
    {
        id: '1',
        name: '🐙 Takoyaki',
        time: '30–40 minutes',
        servings: '4',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2025/08/Takoyaki-Recipe-2966-II-1024x1536.jpg' },
            { uri: 'https://static01.nyt.com/images/2024/01/10/multimedia/ND-Takoyaki-wfhg/ND-Takoyaki-wfhg-mediumSquareAt3X.jpg' },
            { uri: 'https://www.finedininglovers.com/sites/default/files/recipe_content_images/takoyaki-recipe%C2%A9iStock.jpg' }
        ],
        description: 'Octopus Balls, a popular Japanese street food consisting of crispy on the outside and soft on the inside octopus-filled batter balls, topped with savory takoyaki sauce, creamy mayo, seaweed flakes, and bonito flakes.',
        ingredients: [
            'For the Batter:',
            '1 cup (120 g) all-purpose flour',
            '2 cups (480 ml) dashi stock',
            '1 large egg',
            '1 teaspoon soy sauce',
            '½ teaspoon salt',
            '½ teaspoon baking powder (optional)',
            '',
            'For the Filling:',
            '100 g boiled octopus (tako), chopped',
            '2 tablespoons green onions, chopped',
            '1 tablespoon pickled red ginger (benishoga)',
            '2 tablespoons tempura scraps (tenkasu)',
            '',
            'For the Toppings:',
            '2 tablespoons takoyaki sauce',
            '2 tablespoons Japanese mayonnaise',
            '1 teaspoon aonori (seaweed flakes)',
            '1 tablespoon katsuobushi (bonito flakes)',
        ],
        steps: [
            'In a bowl, whisk together flour, salt, and baking powder. Add dashi stock, egg, and soy sauce. Mix until smooth and slightly runny.',
            'Preheat the takoyaki pan over medium heat and brush each hole generously with oil.',
            'Pour the batter into each hole, slightly overflowing the edges.',
            'Add octopus, green onions, pickled ginger, and tenkasu into each mold.',
            'When edges start to set (after 1–2 minutes), use a skewer to flip each takoyaki 90°. Tuck in any overflowed batter to form a ball.',
            'Continue rotating every minute until golden brown on all sides (about 6–7 minutes total).',
            'Transfer to a plate, drizzle with takoyaki sauce and mayonnaise, then sprinkle aonori and bonito flakes on top.',
            'Serve hot and enjoy!',
        ],
    },
    {
        id: '2',
        name: '🍙 Onigiri',
        time: '10 minutes',
        servings: '2–3',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2023/09/Onigiri-Japanese-Rice-Balls-2053-II-1024x1536.jpg' },
            { uri: 'https://allwaysdelicious.com/wp-content/uploads/2012/12/onigiri-hero-1-500x500.jpg' },
            { uri: 'https://brokebankvegan.com/wp-content/uploads/2023/01/Onigiri-23.jpg' }
        ],
        description: 'Japanese Rice Balls, a simple and versatile snack made with seasoned rice and various fillings, shaped into triangles or balls, and wrapped with nori seaweed.',
        ingredients: [
            '1 cup cooked Japanese rice',
            'A pinch of salt',
            'Fillings: tuna mayo, pickled plum (umeboshi), or salmon flakes',
            'Nori (seaweed sheets)',
        ],
        steps: [
            'Wet your hands and sprinkle with salt.',
            'Take a handful of rice and place filling in the center.',
            'Shape into a triangle or ball.',
            'Wrap with a strip of nori and serve.',
        ],
    },
    {
        id: '3',
        name: '🍢 Yakitori',
        time: '20–25 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2024/04/Yakitori-7804-II-1024x1536.jpg' },
            { uri: 'https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_744,ar_5:4/v1/img/recipes/74/84/4/wJzaUOYASw64dUqTpa9Z_yakitori%20SITE.jpg' },
            { uri: 'https://thejapanesepantry.com/cdn/shop/articles/Yakitori_Tare.jpg?v=1616626587' }
        ],
        description: 'Grilled Chicken Skewers, a popular Japanese street food featuring bite-sized pieces of chicken and green onions grilled to perfection and glazed with a savory-sweet sauce.',
        ingredients: [
            '200 g chicken thigh (cubed)',
            'Green onions (cut into 1-inch pieces)',
            '2 tablespoons soy sauce',
            '1 tablespoon mirin',
            '1 tablespoon sugar',
            'Bamboo skewers',
        ],
        steps: [
            'Mix soy sauce, mirin, and sugar to make the sauce.',
            'Thread chicken pieces and green onions onto skewers.',
            'Grill or pan-fry until golden brown, brushing with sauce while cooking.',
            'Serve hot — savory, smoky, and perfect with rice or beer.',
        ],
    },
    {
        id: '4',
        name: '🍡 Dango',
        time: '20 minutes',
        servings: '4 skewers',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2019/09/Tsukimi-Dango-0908-II.jpg' },
            { uri: 'https://www.chopstickchronicles.com/wp-content/uploads/2022/03/hanami-dango-11.jpg' },
            { uri: 'https://int.japanesetaste.com/cdn/shop/articles/how-to-make-hanami-dango-tri-colored-dango-from-scratch-japanese-taste.jpg?v=1737982244&width=5760' }
        ],
        description: 'Sweet Rice Dumplings, chewy and delightful Japanese dumplings made from glutinous rice flour, skewered and glazed with a sweet soy sauce-based glaze.',
        ingredients: [
            '1 cup glutinous rice flour',
            '½ cup water',
            '2 tablespoons soy sauce',
            '2 tablespoons sugar',
            '1 teaspoon cornstarch (for glaze)',
        ],
        steps: [
            'Mix rice flour and water into a smooth dough.',
            'Roll into small balls and boil until they float (about 3 minutes).',
            'Skewer three dumplings per stick.',
            'In a pan, mix soy sauce, sugar, and cornstarch with water to make a glaze.',
            'Brush glaze over dumplings and serve warm.',
        ],
    },
    {
        id: '5',
        name: '🥪 Tamago Sando',
        time: '5–7 minutes',
        servings: '1',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2019/03/Tamago-Sando-II.jpg' },
            { uri: 'https://www.andy-cooks.com/cdn/shop/articles/20240613011505-andy-20cooks-20-20tamago-20egg-20sando.jpg?v=1718518606' },
            { uri: 'https://cdn.shortpixel.ai/spai2/q_glossy+ret_img+to_auto/www.hungryhuy.com/wp-content/uploads/tamago-sando-sq.jpg' }
        ],
        description: 'Japanese Egg Sandwich, a fluffy and creamy sandwich made with soft white bread and a rich egg salad filling, perfect for a quick snack or light meal.',
        ingredients: [
            '2 slices milk bread (shokupan or white bread)',
            '1 hard-boiled egg',
            '1 tablespoon Japanese mayo (Kewpie or regular)',
            'Salt and pepper to taste',
        ],
        steps: [
            'Mash the boiled egg in a bowl.',
            'Add mayo, salt, and pepper, then mix well.',
            'Spread the mixture on one slice of bread and top with the other slice.',
            'Cut off crusts, slice in half, and serve.',
        ],
    },
];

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

export default QuickSnacks;
