import React from 'react';
import { View, Text,FlatList, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import styles from '../Styles/RecipeStyles';

const recipes = [
    {
        id: '1',
        name: 'Nama Chocolate',
        prepTime: '10 minutes',
        chillTime: '4 hours',
        servings: '16-20 pieces',
        image: 'https://www.justonecookbook.com/wp-content/uploads/2019/02/Nama-Chocolate-II.jpg',
        description: 'Rich and creamy Japanese-style chocolate truffles made with high-quality chocolate and fresh cream, dusted with cocoa powder for a decadent treat.',
        ingredients: [
            '400 g dark or milk chocolate (preferably 40–60% cocoa)',
            '200 ml heavy cream (minimum 35% fat)',
            '20 g unsalted butter (optional)',
            'Unsweetened cocoa powder (for dusting)',
            'Pinch of salt (optional)',
            '(Optional: 1 tbsp liqueur such as rum, brandy, or Grand Marnier)',
        ],
        steps: [
            'Line a small square pan with parchment paper.',
            'Finely chop the chocolate and place it in a heatproof bowl.',
            'Heat heavy cream in a saucepan until it begins to simmer (do not boil).',
            'Pour the hot cream over the chopped chocolate and let sit for 1–2 minutes.',
            'Stir gently until smooth and glossy.',
            'Add butter and optional liqueur; stir until fully blended.',
            'Pour the mixture into the lined pan and smooth the surface.',
            'Refrigerate for at least 4 hours, or until firm.',
            'Lift the chocolate from the pan and cut into small squares.',
            'Dust with cocoa powder before serving.',
        ],
    },
    {
        id: '2',
        name: 'Japanese Cheesecake',
        prepTime: '20 minutes',
        chillTime: '45 minutes',
        servings: '6 slices',
        image: 'https://www.justonecookbook.com/wp-content/uploads/2024/12/Japanese-Cheesecake-4671-2024-NEW-II-768x1152.jpg',
        description: 'Light and fluffy Japanese Cheesecake, a delightful dessert that combines the richness of cream cheese with the airy texture of a soufflé, perfect for any occasion.',
        ingredients: [
            '3 eggs (separated)',
            '120 g cream cheese',
            '2 tbsp butter',
            '1/4 cup milk',
            '1/4 cup sugar',
            '2 tbsp flour',
            '1 tbsp cornstarch',
        ],
        steps: [
            'Melt cream cheese, butter, and milk together until smooth.',
            'Mix in flour and cornstarch.',
            'Beat egg whites with sugar until soft peaks form.',
            'Fold egg whites into the batter gently.',
            'Bake at 160°C (320°F) for 40–50 minutes in a water bath.',
            'Let cool before serving — light, jiggly, and fluffy!',
        ],
    },
    {
        id: '3',
        name: 'Daigaku Imo',
        prepTime: '10 minutes',
        chillTime: '15 minutes',
        servings: '2-3',
        image: 'https://www.justonecookbook.com/wp-content/uploads/2020/01/Candied-Sweet-Potatoes-7869-II.jpg',
        description: 'Candied Sweet Potatoes, a popular Japanese snack featuring crispy fried sweet potato wedges coated in a glossy, sweet syrup and sprinkled with sesame seeds.',
        ingredients: [
            '1 Japanese sweet potato (cut into wedges)',
            '2 tbsp sugar',
            '1 tbsp soy sauce',
            '1 tbsp honey or corn syrup',
            'Oil for frying',
            'Sesame seeds (for garnish)',
        ],
        steps: [
            'Fry sweet potato wedges until golden brown.',
            'In another pan, heat sugar, soy sauce, and honey until it thickens.',
            'Toss fried potatoes in the syrup to coat evenly.',
            'Sprinkle sesame seeds and serve warm.',
        ],
    },
    {
        id: '4',
        name: 'Dorayaki',
        prepTime: '10 minutes',
        chillTime: '15 minutes',
        servings: '4 (2 sandwiches)',
        image: 'https://www.justonecookbook.com/wp-content/uploads/2018/02/Purin-Dora-II.jpg',
        description: 'A beloved Japanese confection consisting of two fluffy pancakes sandwiched together with a sweet filling, traditionally red bean paste but also delicious with custard or chocolate.',
        ingredients: [
            '1 cup flour',
            '2 eggs',
            '1/2 cup sugar',
            '1 tbsp honey',
            '1/2 tsp baking powder',
            '1/4 cup water',
            '1/2 cup red bean paste (anko)',
        ],
        steps: [
            'Mix eggs, sugar, honey, and water',
            'Add flour and baking powder; whisk until smooth.',
            'Cook small pancake rounds on a lightly oiled pan.',
            'When bubbles appear, flip and cook until golden.',
            'Sandwich red bean paste between two pancakes.',
        ],
    },
    {
        id: '5',
        name: 'Mochi',
        prepTime: '10 minutes',
        chillTime: '3 minutes',
        servings: '6-8 pieces',
        image: 'https://www.justonecookbook.com/wp-content/uploads/2020/03/Warabi-Mochi-1599-II-768x1152.jpg',
        description: 'Soft and chewy Japanese rice cakes made from glutinous rice flour, often filled with sweet fillings like red bean paste or fruit, and dusted with starch to prevent sticking.',
        ingredients: [
            '1 cup glutinous rice flour',
            '3/4 cup water',
            '1/4 cup sugar',
            'Cornstarch or potato starch (for dusting)',
            'Optional filling: red bean paste, strawberry, or ice cream',
        ],
        steps: [
            'In a bowl, mix rice flour, sugar, and water until smooth.',
            'Microwave for 2 minutes, stir, then microwave again for 1 more minute.',
            'Dust your surface with starch and knead mochi until less sticky.',
            'Cut into pieces and fill with red bean paste or fruit if desired.',
            'Dust again and serve!',
        ],
    },
    {
        id: '6',
        name: 'Matcha Ice Cream',
        prepTime: '10 minutes',
        chillTime: '3-4 hours',
        servings: '2-3',
        image: 'https://www.justonecookbook.com/wp-content/uploads/2021/08/Green-Tea-Ice-Cream-0120-II-760x1140.jpg',
        description: 'Creamy and refreshing Japanese green tea ice cream made with matcha powder, perfect for a cool treat on a warm day or as a delightful dessert.',
        ingredients: [
            '1 cup heavy cream',
            '1/2 cup milk',
            '1/3 cup sugar',
            '2 tsp matcha powder',
        ],
        steps: [
            'Whisk matcha and sugar together to remove lumps.',
            'Add milk and mix until smooth, then add cream.',
            'Pour mixture into an ice cream maker or freeze in a container.',
            'Stir every 30 minutes if freezing manually, until creamy.',
            'Serve chilled with red beans or mochi balls.',
        ],
    },
    {
        id: '7',
        name: 'Fluffy Japanese Soufflé Pancakes',
        prepTime: '15 minutes',
        chillTime: '10 minutes',
        servings: '2-3 pancakes',
        image: 'https://www.justonecookbook.com/wp-content/uploads/2024/11/Fluffy-Japanese-Souffle-Pancakes-9319-II-760x1140.jpg',
        description: 'Light and airy Japanese soufflé pancakes that are thick, fluffy, and melt-in-your-mouth, perfect for a special breakfast or dessert treat.',
        ingredients: [
            '2 large eggs (separated)',
            '2 tbsp milk',
            '1/2 tsp vanilla extract',
            '1/4 cup (30 g) cake flour',
            '1/2 tsp baking powder',
            '2 tbsp sugar',
            '1/2 tsp lemon juice (optional)',
            'Oil or butter (for cooking)',
            'Powdered sugar, whipped cream, maple syrup, or fruits (for serving)',
        ],
        steps: [
            'Separate the egg yolks and whites into two bowls.',
            'In the yolk bowl, whisk milk and vanilla until smooth.',
            'Sift in flour and baking powder; whisk until lump-free.',
            'Beat egg whites with lemon juice until foamy.',
            'Gradually add sugar and beat until stiff peaks form.',
            'Fold meringue into the yolk mixture gently.',
            'Heat a non-stick pan on low heat and lightly grease.',
            'Scoop batter to form tall pancakes (use a ring mold if desired).',
            'Add a spoonful of water to the pan and cover with a lid.',
            'Cook 4–5 minutes per side until puffed and golden.',
            'Serve immediately with toppings of your choice.',
        ],
    },
];

const Desserts = ({ navigation }) => {
    const renderRecipe = ({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}>
            <Image source={{ uri: item.image }} style={styles.recipeImage} />
            <Text style={styles.recipeTitle}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerEmoji}>🍰</Text>
                <Text style={styles.headerTitle}>Desserts Recipes</Text>
                <Text style={styles.headerSubtitle}>Satisfy Your Cravings, The Japanese Way</Text>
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

                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navEmoji}>❤️</Text>
                    <Text style={styles.navText}>Favorites</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default Desserts;