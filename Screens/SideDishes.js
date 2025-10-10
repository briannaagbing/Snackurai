import React from 'react';
import { View, Text, FlatList, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import styles from '../Styles/RecipeStyles';

const recipes = [
    {
        id: '1',
        name: 'Tamagoyaki',
        time: '10–12 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2012/03/Tamagoyaki-IV.jpg' },
            { uri: 'https://static01.nyt.com/images/2019/07/16/dining/kwr-tamagoyaki/kwr-tamagoyaki-threeByTwoLargeAt2X.jpg' },
            { uri: 'https://www.simplyrecipes.com/thmb/Ev1mo-qks2PaXRiDVLx9mXYn62I=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-Tamagoyaki-LEAD-10-ca5d4495f3184f73969f8f66cf84dc6d.jpg' }
        ],
        description: 'Japanese Rolled Omelette, a slightly sweet and savory layered omelette made by rolling together several thin layers of cooked egg, perfect for breakfast or as a side dish.',
        ingredients: [
            '2 eggs',
            '1 teaspoon soy sauce',
            '1 teaspoon sugar',
            '1 teaspoon mirin',
        ],
        steps: [
            'Beat all ingredients together in a bowl.',
            'Pour a thin layer of the mixture into a small pan and cook lightly.',
            'When the egg begins to set, roll it up from one side.',
            'Push the roll to one side of the pan, pour in more egg mixture, and roll again.',
            'Repeat until all egg mixture is used.',
            'Slice into pieces and serve warm or at room temperature.'
        ],
    },
    {
        id: '2',
        name: 'Japanese Roasted Kabocha Squash',
        time: '35–40 minutes',
        servings: '3-4',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2022/11/Roasted-Kabocha-1111-II-800x1200.jpg' },
            { uri: 'https://cdn.loveandlemons.com/wp-content/uploads/2021/10/kabocha-squash-recipe.jpg' },
            { uri: 'https://www.foodandwine.com/thmb/lW20OTOy-kiB6nEBvmtp9OfSyGU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/roasted-kabocha-with-maple-syrup-and-ginger-XL-RECIPE1116_0-5fba406021f045949f4a848f4b0fb498.jpg' }
        ],
        description: 'A simple and delicious side dish featuring kabocha squash, roasted to bring out its natural sweetness and enhanced with a savory glaze of soy sauce and mirin.',
        ingredients: [
            '½ medium kabocha squash (about 600 g / 1.3 lb)',
            '2 tablespoons olive oil or sesame oil',
            '1 tablespoon soy sauce',
            '1 tablespoon mirin',
            '1 teaspoon sugar or honey',
            '¼ teaspoon salt',
            '1 teaspoon black sesame seeds (for garnish)',
        ],
        steps: [
            'Wash the kabocha, slice in half, and remove seeds',
            'Cut into ½-inch thick wedges (you can leave the skin on).',
            'In a bowl, mix oil, soy sauce, mirin, sugar (or honey), and salt.',
            'Toss kabocha slices in the mixture to coat evenly.',
            'Preheat oven to 200°C (400°F) and line a baking tray with parchment paper.',
            'Arrange slices in a single layer and roast for 25–30 minutes, flipping halfway through.',
            'Once tender and caramelized, transfer to a plate and sprinkle with black sesame seeds.',
            'Serve warm or at room temperature.',
        ],
    },
    {
        id: '3',
        name: 'Sunomono',
        time: '10 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2023/07/Japanese-Cucumber-Salad-Sunomono-0734-II-800x1200.jpg' },
            { uri: 'https://cdn.shortpixel.ai/spai2/q_glossy+ret_img+to_auto/www.hungryhuy.com/wp-content/uploads/sunomono-thumbnail.jpg' },
            { uri: 'https://www.foodandwine.com/thmb/ftb36LTJR8xP8HFYSv5IlV4gBE0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/sunomono-FT-RECIPE0325-c1125f6b7d054c0b8131164e83fe7cf0.jpg' }
        ],
        description: 'Japanese Cucumber Salad, a light and refreshing side dish made with thinly sliced cucumbers dressed in a tangy mixture of rice vinegar, sugar, and soy sauce, perfect for cleansing the palate.',
        ingredients: [
            '1 cucumber (thinly sliced)',
            '1 tablespoon rice vinegar',
            '½ teaspoon soy sauce',
            '¼ teaspoon salt',
            'Toasted sesame seeds (optional)',
        ],
        steps: [
            'Sprinkle cucumber slices with salt and let sit for 5 minutes.',
            'Squeeze out excess water gently.',
            'In a small bowl, mix rice vinegar, sugar, and soy sauce.',
            'Toss cucumbers in the dressing.',
            'Garnish with sesame seeds and chill before serving.',
        ],
    },
    {
        id: '4',
        name: 'Nasu Dengaku',
        time: '15–20 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2025/02/Miso-Glazed-Eggplant-3360-II-800x1200.jpg' },
            { uri: 'https://www.chopstickchronicles.com/wp-content/uploads/2016/04/Nasu-Dengaku-update-31.jpg' },
            { uri: 'https://asianinspirations.com.au/wp-content/uploads/2020/12/R00277-Nasu-Dengaku-Miso.jpg' }
        ],
        description: 'Miso-Glazed Eggplant, a savory and slightly sweet Japanese side dish featuring tender eggplant halves topped with a rich miso glaze, perfect for complementing any meal.',
        ingredients: [
            '1 eggplant (halved lengthwise)',
            '1 tablespoon miso paste',
            '1 tablespoon mirin',
            '½ tablespoon sugar',
            '½ tablespoon soy sauce',
            'Oil for cooking',
        ],
        steps: [
            'Score the inside of each eggplant half in a crisscross pattern.',
            'Brush with oil and pan-fry (or grill) until soft and golden.',
            'In a small pan, combine miso, mirin, sugar, and soy sauce to make the glaze.',
            'Spread the glaze on top of the cooked eggplant.',
            'Cook for another 1–2 minutes until the glaze slightly caramelizes.',
            'Serve warm.',
        ],
    },
    {
        id: '5',
        name: 'Horenso No Goma-ae',
        time: '8 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2023/03/Goma-Dare-Sesame-Sauce-7016-II-800x1200.jpg' },
            { uri: 'https://www.storyofakitchen.com/images/2017/05/spinach-gomaae.jpg' },
            { uri: 'https://thesidesmith.com/wp-content/uploads/2024/11/Japanese-Sesame-Spinach-Salad-Recipe.jpg' }
        ],
        description: 'Spinach with Sesame Dressing, a simple and nutritious Japanese side dish featuring blanched spinach tossed in a flavorful sesame dressing made from ground sesame seeds, soy sauce, and sugar.',
        ingredients: [
            '1 bunch spinach',
            '2 tablespoons sesame seeds',
            '1 tablespoon soy sauce',
            '1 teaspoon sugar',
        ],
        steps: [
            'Boil spinach for 30 seconds, then rinse under cold water.',
            'Squeeze out excess water and cut into bite-sized pieces.',
            'Grind sesame seeds in a bowl or mortar and pestle.',
            'Mix in soy sauce and sugar to form the dressing.',
            'Toss spinach in the sesame dressing and serve.',
        ],
    },
];

const SideDishes = ({ navigation }) => {
    const renderRecipe = ({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}>
            <Image source={item.images[0]} style={styles.recipeImage} />
            <Text style={styles.recipeTitle}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerEmoji}>🍤</Text>
                <Text style={styles.headerTitle}>Side Dishes Recipes</Text>
                <Text style={styles.headerSubtitle}>Quick Japanese Add-Ons for Every Plate</Text>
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

export default SideDishes;