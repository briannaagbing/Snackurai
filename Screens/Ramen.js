import React from 'react';
import { View, Text, FlatList, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import styles from '../Styles/RecipeStyles';

const recipes = [
    {
        id: '1',
        name: '⛩️ Shoyu Ramen',
        time: '45–60 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2023/04/Shoyu-Ramen-8285-II-1024x1536.jpg' },
            { uri: 'https://static01.nyt.com/images/2024/01/10/multimedia/ND-Shoyu-Ramen-qflv/ND-Shoyu-Ramen-qflv-mediumSquareAt3X.jpg' },
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2023/04/Spicy-Shoyu-Ramen-8055-I.jpg' }
        ],
        description: 'Soy Sauce Ramen, a classic Japanese noodle soup with a savory soy-based broth, topped with chashu pork, soft-boiled eggs, and green onions.',
        ingredients: [
            '4 cups (1 liter) chicken stock or dashi',
            '1 ½ tablespoons soy sauce',
            '1 tablespoon sake',
            '1 tablespoon mirin',
            '1 teaspoon sesame oil',
            '1 clove garlic, minced',
            '1 small piece ginger, sliced',
            '1 teaspoon sugar',
            '2 servings ramen noodles',
            '2 soft-boiled eggs (ajitsuke tamago)',
            '2 slices chashu (braised pork belly) or cooked chicken',
            'Menma (bamboo shoots)',
            'Green onions, finely sliced',
            'Nori (seaweed sheets)',
        ],
        steps: [
            'Prepare the broth: In a pot, heat sesame oil and sauté garlic and ginger until fragrant.',
            'Add chicken stock, soy sauce, sake, mirin, and sugar.',
            'Simmer for 20 minutes, then strain if desired.',
            'Cook the noodles according to package instructions.',
            'Drain and divide noodles evenly into serving bowls.',
            'Pour hot broth over noodles.',
            'Arrange chashu, eggs, menma, green onions, and nori on top.',
            'Serve immediately while steaming hot.',
        ],
    },
    {
        id: '2',
        name: '🍥 Miso Ramen',
        time: '45–55 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2019/05/Miso-Ramen-II.jpg' },
            { uri: 'https://images.getrecipekit.com/20230426094845-miso-20chashu-20ramen.jpg?aspect_ratio=16:9&quality=90&' },
            { uri: 'https://hikarimiso.com/wp-content/uploads/2024/05/Trimmed_03_Miso-Ramen_02_M.jpg' }
        ],
        description: 'Miso Ramen, a flavorful Japanese noodle soup with a rich miso-based broth, topped with corn, bean sprouts, chashu pork, and green onions.',
        ingredients: [
            '4 cups (1 liter) chicken or pork broth',
            '2 tablespoons miso paste (red or mixed)',
            '1 tablespoon soy sauce',
            '1 tablespoon mirin',
            '1 tablespoon sake',
            '1 teaspoon sesame oil',
            '1 clove garlic, minced',
            '1 small piece ginger, minced',
            '1 teaspoon sugar',
            '2 servings ramen noodles',
            '2 slices chashu (braised pork) or cooked chicken',
            '1/2 cup corn kernels',
            '1/2 cup bean sprouts',
            'Green onions, finely chopped',
            'Nori (seaweed sheets)',
            'Soft-boiled egg (optional)',
        ],
        steps: [
            'Heat sesame oil in a pot and sauté garlic and ginger until fragrant.',
            'Add miso paste, soy sauce, mirin, sake, and sugar; stir to combine.',
            'Pour in broth and simmer for 20–25 minutes.',
            'Cook noodles separately and divide into bowls.',
            'Pour hot miso broth over noodles.',
            'Top with chashu, corn, bean sprouts, green onions, and nori.',
            'Add a soft-boiled egg if desired and serve hot.',
        ],
    },
    {
        id: '3',
        name: '🐷 Tonkotsu Ramen',
        time: '1 hour',
        servings: '1',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2025/05/Easy-Tonkotsu-Ramen-Recipe-8642-I-1-1200x800.jpg' },
            { uri: 'https://www.seriouseats.com/thmb/IBikLAGkkP2QVaF3vLIk_LeNqHM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/rich-and-creamy-tonkotsu-ramen-broth-from-scratch-recipe-Diana-Chistruga-hero-6d318fadcca64cc9ac3e1c40fc7682fb.JPG' },
            { uri: 'https://glebekitchen.com/wp-content/uploads/2017/04/tonkotsuramenfront-500x500.jpg' }
        ],
        description: 'Pork Bone Ramen, a simplified version of the rich and creamy Japanese noodle soup made with pork broth, flavored with soy sauce and garlic oil, topped with chashu pork, boiled egg, and green onions.',
        ingredients: [
            '1 serving ramen noodles',
            '2 cups pork broth (use tonkotsu soup base or pork bone broth packet)',
            '1 tablespoon soy sauce',
            '1 teaspoon garlic oil (mayu) or sesame oil',
            'Toppings:',
            'Chashu pork',
            'Green onions',
            'Boiled egg',
            'Black garlic oil',
        ],
        steps: [
            'Heat pork broth in a pot and season with soy sauce and garlic oil.',
            'Cook ramen noodles, drain, and place in a bowl.',
            'Pour hot broth over noodles.',
            'Add toppings like pork slices and eggs.',
            'Serve with extra sesame oil for depth.',
        ],
    },
    {
        id: '4',
        name: '🧂 Shio Ramen',
        time: '20–25 minutes',
        servings: '1',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2022/08/Shio-Ramen-9487-II.jpg' },
            { uri: 'https://gastroplant.com/wp-content/uploads/2019/08/1406_Vegan-Shio-Ramen_550.jpg' },
            { uri: 'https://gastroplant.com/wp-content/uploads/2019/08/1406_Vegan-Shio-Ramen_003.jpg' }
        ],
        description: 'Salt Ramen, a light and clear Japanese noodle soup with a delicate salt-based broth, garnished with chicken slices, corn, boiled egg, and green onions.',
        ingredients: [
            '1 serving ramen noodles',
            '2 cups chicken broth',
            '1 teaspoon salt (adjust to taste)',
            '1 tablespoon soy sauce',
            '1 teaspoon sesame oil',
            '1/2 teaspoon minced garlic',
            'Chicken slices',
            'Corn',
            'Boiled egg',
            'Green onions',
        ],
        steps: [
            'In a pot, combine chicken broth, garlic, salt, soy sauce, and sesame oil.',
            'Simmer gently for 3–5 minutes.',
            'Add cooked ramen noodles into a bowl.',
            'Pour broth over noodles.',
            'Garnish with toppings and serve hot.',
        ],
    },
    {
        id: '5',
        name: '🌶️ Spicy Ramen',
        time: '30–40 minutes',
        servings: '1',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2023/03/Tan-Tan-Ramen-6841-II-1024x1536.jpg' },
            { uri: 'https://dinnerthendessert.com/wp-content/uploads/2023/08/Spicy-Ramen-10.jpg' },
            { uri: 'https://lindseyeatsla.com/wp-content/uploads/2025/01/Lindsey_Eats_Spicy_Miso_Ramen-2.jpg' }
        ],
        description: 'Spicy Ramen (Tantanmen Style), a flavorful Japanese noodle soup inspired by Tantanmen, featuring a spicy miso and sesame broth, topped with ground pork, bok choy, and green onions.',
        ingredients: [
            '1 serving ramen noodles',
            '2 cups chicken or pork broth',
            '1 tablespoon miso paste',
            '1 tablespoon soy sauce',
            '1 tablespoon chili paste or chili oil',
            '1 teaspoon sesame paste or peanut butter (for creaminess)',
            'Ground pork',
            'Bok choy',
            'Green onions',
            'Sesame seeds',
        ],
        steps: [
            'Sauté ground pork with chili oil until browned.',
            'In a pot, mix broth, miso paste, soy sauce, and sesame paste; bring to a simmer.',
            'Cook noodles and place them in a bowl.',
            'Pour hot soup over noodles.',
            'Top with ground pork, bok choy, and sesame seeds.',
            'Drizzle extra chili oil on top for a spicy kick.',
        ],
    },
];

const Ramen = ({ navigation }) => {
    const renderRecipe = ({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}>
            <Image source={item.images[0]} style={styles.recipeImage} />
            <Text style={styles.recipeTitle}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerEmoji}>🍜</Text>
                <Text style={styles.headerTitle}>Ramen Recipes</Text>
                <Text style={styles.headerSubtitle}>Authentic Japanese noodle soups 🍥</Text>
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

export default Ramen;
