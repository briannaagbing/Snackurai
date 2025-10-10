import React from 'react';
import { View, Text, FlatList, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import styles from '../Styles/RecipeStyles';

const recipes = [
    {
        id: '1',
        name: 'Matcha Latte',
        time: '5 minutes',
        servings: '1',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2023/07/Iced-Matcha-Latte-0331-V-768x1152.jpg' },
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2022/12/Matcha-Latte-4598-I-1-500x375.jpg' },
            { uri: 'https://www.modernfarmhouseeats.com/wp-content/uploads/2022/02/starbucks-iced-matcha-latte-8.jpg' }
        ],
        description: 'A creamy and vibrant Japanese green tea latte made with matcha powder and milk, served hot or iced for a refreshing treat.',
        ingredients: [
            '1 teaspoon matcha powder',
            '2 tablespoons hot water',
            '1 cup milk (any type)',
            '1–2 teaspoons sugar or honey (optional)',
            'Ice (for iced version)',
        ],
        steps: [
            'Whisk matcha powder with hot water until smooth and frothy.',
            'Heat or froth milk, then pour over the matcha.',
            'Add sweetener to taste.',
            'For iced: pour matcha over ice and cold milk.',
            'Stir and enjoy the beautiful green layers!',
        ],
    },
    {
        id: '2',
        name: 'Yuzu Lemonade',
        time: '5 minutes',
        servings: '1',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2024/12/Yuzu-Syrup-5013-II-760x1140.jpg' },
            { uri: 'https://streetsmartnutrition.com/wp-content/uploads/2025/04/Sparkling-Yuzu-Lemonade-05.jpg' },
            { uri: 'https://store.lacherpatisserie.com/cdn/shop/files/yuzu-lemonade.jpg?v=1730254083' }
        ],
        description: 'A refreshing and tangy Japanese citrus drink made with yuzu juice, perfect for a hot day or as a zesty treat.',
        ingredients: [
            '2 tablespoons yuzu juice (or mix lemon + lime juice as substitute)',
            '1 tablespoon honey or sugar syrup',
            '1 cup cold water or soda water',
            'Ice cubes',
            'Lemon slices (optional)',
        ],
        steps: [
            'In a glass, mix yuzu juice and honey until dissolved.',
            'Add ice and pour in cold water or soda water.',
            'Stir gently and garnish with lemon slices.',
        ],
    },
    {
        id: '3',
        name: 'Hōjicha Milk Tea',
        time: '7-8 minutes',
        servings: '1',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2023/09/Iced-Hojicha-Latte-3625-III-a-760x1140.jpg' },
            { uri: 'https://www.japanesecooking101.com/wp-content/uploads/2019/06/DSC00499b.jpg' },
            { uri: 'https://www.livingrichlyonabudget.com/wp-content/uploads/2023/10/Hojicha-Milk-Tea-Boba-Recipe-300x300.jpg' }
        ],
        description: 'A warm and comforting Japanese roasted green tea latte made with hōjicha leaves and milk, offering a unique nutty flavor.',
        ingredients: [
            '1 tablespoon hōjicha tea leaves (or 1 tea bag)',
            '1 cup milk',
            '1–2 teaspoons sugar or honey',
        ],
        steps: [
            'Brew hōjicha in hot milk for about 5 minutes.',
            'Strain the tea leaves.',
            'Add sweetener and stir.',
            'Serve warm — or pour over ice for an iced version.',
        ],
    },
    {
        id: '4',
        name: 'Calpis Soda',
        time: '5 minutes',
        servings: '1',
        images: [
            { uri: 'https://www.chopstickchronicles.com/wp-content/uploads/2016/09/calpis-12-768x768.jpg' },
            { uri: 'https://www.chopstickchronicles.com/wp-content/uploads/2016/09/calpis-12.jpg' },
            { uri: 'https://kneadinglovecom.wordpress.com/wp-content/uploads/2020/04/a1d62ae9-d5fb-4817-9a40-96a9f17715b1_1_201_a-1.jpeg?w=1200' }
        ],
        description: 'A popular Japanese soft drink with a unique sweet and tangy flavor, made from fermented milk and often enjoyed mixed with soda water for a fizzy treat.',
        ingredients: [
            '3 tablespoons plain yogurt',
            '1 tablespoon lemon juice',
            '1 tablespoon sugar or honey',
            '½ cup cold water',
            '½ cup soda water',
        ],
        steps: [
            'In a glass, mix yogurt, lemon juice, and sugar until smooth.',
            'Add cold water and stir well.',
            'Top with soda water and ice.',
            'Stir lightly and enjoy the fizzy tang!',
        ],
    },
    {
        id: '5',
        name: 'Ichigo Miruku',
        time: '5 minutes',
        servings: '1',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2024/11/Showa-style-Japanese-Strawberry-Milk-6741-II.jpg' },
            { uri: 'https://sudachirecipes.com/wp-content/uploads/2023/05/Japanese-strawberry-milk-1.jpg' },
            { uri: 'https://static.ffx.io/images/$zoom_0.1298%2C$multiply_0.7725%2C$ratio_1.5%2C$width_756%2C$x_0%2C$y_51/t_crop_custom/q_86%2Cf_auto/c0d46f8fc150dc28e63eec4fcfff960e86a7ed28' }
        ],
        description: 'A nostalgic Japanese strawberry milk drink made with fresh strawberries and milk, sweetened to perfection for a delightful treat.',
        ingredients: [
            '5–6 fresh strawberries',
            '1 tablespoon sugar',
            '1 cup cold milk',
            'Ice cubes',
        ],
        steps: [
            'Mash strawberries and sugar together until syrupy.',
            'Pour milk over the mixture and stir well.',
            'Add ice and mix again.',
            'Optionally blend for a smoother drink.',
        ],
    },
    {
        id: '6',
        name: 'Royal Milk Tea',
        time: '10 minutes',
        servings: '1-2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2020/04/Royal-Milk-Tea-4740-IV-760x1140.jpg' },
            { uri: 'https://www.corianderandlace.com/wp-content/uploads/2022/11/japanese-royal-milk-tea-1.jpg' },
            { uri: 'https://iheartumami.com/wp-content/uploads/2024/11/Royal-milk-tea.jpg' }
        ],
        description: 'A rich and creamy Japanese milk tea made with black tea and milk, sweetened to taste, perfect for a cozy afternoon drink.',
        ingredients: [
            '1 cup (240 ml) water',
            '1 cup (240 ml) whole milk (or any milk of choice)',
            '2 tablespoons loose-leaf black tea (or 2–3 black tea bags)',
            '1–2 teaspoons sugar (adjust to taste)',
        ],
        steps: [
            'In a small saucepan, bring water to a gentle boil.',
            'Add black tea leaves (or bags) and simmer for 1–2 minutes over low heat.',
            'Pour in milk and simmer for another 2–3 minutes, stirring occasionally (do not boil too strongly).',
            'Turn off the heat and let steep for 1 minute.',
            'Strain the tea (or remove bags) and stir in sugar while hot.',
            'Serve warm — or chill and pour over ice for Iced Royal Milk Tea.',
        ],
    },
];

const Drinks = ({ navigation }) => {
    const renderRecipe = ({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}>
            <Image source={item.images[0]} style={styles.recipeImage} />
            <Text style={styles.recipeTitle}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerEmoji}>🍵</Text>
                <Text style={styles.headerTitle}>Desserts</Text>
                <Text style={styles.headerSubtitle}>Refreshing Sips to Pair with Every Meal</Text>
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

export default Drinks;
