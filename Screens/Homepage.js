import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, TextInput, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { recipes } from '../Components/recipes'; 
import { HomepageStyles } from '../Styles/HomepageStyles';

const categories = [
    { id: '1', name: '🍳 Breakfast Recipes', screen: 'Breakfast' },
    { id: '2', name: '🍚 Rice Bowl Recipes', screen: 'RiceBowl' },
    { id: '3', name: '🍜 Ramen Recipes', screen: 'Ramen' },
    { id: '4', name: '🍘 Quick Snacks Recipes', screen: 'QuickSnacks' },
    { id: '5', name: '🍤 Side Dishes Recipes', screen: 'SideDishes' },
    { id: '6', name: '🍰 Dessert Recipes', screen: 'Desserts' },
    { id: '7', name: '🍵 Drinks Recipes', screen: 'Drinks' },
];

const Homepage = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    // const allItems = [...categories.map(c => ({ ...c, type: 'category' })), ...recipes.map(r => ({ ...r, type: 'recipe' }))];
    // const filteredItems = searchQuery ? allItems.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase())) : [];
    const allRecipes = Object.values(recipes).flat();
    const filteredItems = searchQuery
        ? allRecipes.filter(recipe =>
                recipe.name.toLowerCase().includes(searchQuery.toLowerCase())
            )
        : [];

    return (
        <SafeAreaView style={HomepageStyles.container}>
            <View style={HomepageStyles.searchContainer}>
                <TextInput
                    style={HomepageStyles.searchInput}
                    placeholder="Search categories and recipes..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            {searchQuery ? (
                <FlatList
                    data={filteredItems}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={HomepageStyles.resultItem}
                            // onPress={() => {
                            //     if (item.type === 'category') {
                            //         navigation.navigate(item.screen);
                            //     } else {
                            //         navigation.navigate('RecipeDetail', { recipe: item });
                            //     }
                            // }}
                            onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
                        >
                            <Text style={HomepageStyles.resultText}>{item.name}</Text>
                        </TouchableOpacity>
                    )}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingBottom: 100 }}
                />
            ) : (
                <ScrollView contentContainerStyle={HomepageStyles.scrollContent}>
                <View style={HomepageStyles.headerContainer}>
                    <Text style={HomepageStyles.title}>Welcome to Snackurai 🥢</Text>
                    <Text style={HomepageStyles.subtitle}>
                        Discover your next favorite Japanese recipe!
                    </Text>
                </View>

                <View style={HomepageStyles.sectionHeader}>
                    <Text style={HomepageStyles.sectionTitle}>🍱 Categories</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
                        <Text style={HomepageStyles.seeAll}>See All →</Text>
                    </TouchableOpacity>
                </View>

                <View style={HomepageStyles.categoryRow}>
                    <TouchableOpacity
                        style={HomepageStyles.categoryCard}
                        onPress={() => navigation.navigate('Breakfast')}
                    >
                        <Text style={HomepageStyles.categoryEmoji}>🍳</Text>
                        <Text style={HomepageStyles.categoryText}>Breakfast</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={HomepageStyles.categoryCard}
                        onPress={() => navigation.navigate('RiceBowl')}
                    >
                        <Text style={HomepageStyles.categoryEmoji}>🍚</Text>
                        <Text style={HomepageStyles.categoryText}>Rice Bowl</Text>
                    </TouchableOpacity>
                </View>

                <View style={HomepageStyles.featuredSection}>
                    <Text style={HomepageStyles.sectionTitle}>Featured Recipes 👨🏻‍🍳</Text>
                </View>

                <View style={HomepageStyles.featuredContainer}>
                    <Image
                        source={require('../Assets/misosoup.jpg')}
                        style={HomepageStyles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={HomepageStyles.featuredTextContainer}>
                        <Text style={HomepageStyles.featuredText}>🍲 Miso Soup</Text>
                    </View>
                </View>

                <View style={HomepageStyles.featuredContainer}>
                    <Image
                        source={require('../Assets/gyudon.jpg')}
                        style={HomepageStyles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={HomepageStyles.featuredTextContainer}>
                        <Text style={HomepageStyles.featuredText}>🥩 Gyudon</Text>
                    </View>
                </View>

                <View style={HomepageStyles.featuredContainer}>
                    <Image
                        source={require('../Assets/shoyuramen.jpg')}
                        style={HomepageStyles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={HomepageStyles.featuredTextContainer}>
                        <Text style={HomepageStyles.featuredText}>🍜 Shoyu Ramen</Text>
                    </View>
                </View>

                <View style={HomepageStyles.featuredContainer}>
                    <Image
                        source={require('../Assets/takoyaki.jpg')}
                        style={HomepageStyles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={HomepageStyles.featuredTextContainer}>
                        <Text style={HomepageStyles.featuredText}>🐙 Takoyaki</Text>
                    </View>
                </View>

                <View style={HomepageStyles.featuredContainer}>
                    <Image
                        source={require('../Assets/tamagoyaki.jpg')}
                        style={HomepageStyles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={HomepageStyles.featuredTextContainer}>
                        <Text style={HomepageStyles.featuredText}>🥚 Tamagoyaki</Text>
                    </View>
                </View>

                <View style={HomepageStyles.featuredContainer}>
                    <Image
                        source={require('../Assets/namachoco.jpg')}
                        style={HomepageStyles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={HomepageStyles.featuredTextContainer}>
                        <Text style={HomepageStyles.featuredText}>🍫 Nama Chocolate</Text>
                    </View>
                </View>

                <View style={HomepageStyles.featuredContainer}>
                    <Image
                        source={require('../Assets/matchalatte.jpg')}
                        style={HomepageStyles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={HomepageStyles.featuredTextContainer}>
                        <Text style={HomepageStyles.featuredText}>🍵 Matcha Latte</Text>
                    </View>
                </View>
            </ScrollView>
            )}

            <View style={HomepageStyles.navbar}>
                <TouchableOpacity style={HomepageStyles.navItem}>
                    <Text style={HomepageStyles.navEmoji}>🏠</Text>
                    <Text style={HomepageStyles.navText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={HomepageStyles.navItem}
                    onPress={() => navigation.navigate('Categories')}
                >
                    <Text style={HomepageStyles.navEmoji}>🍱</Text>
                    <Text style={HomepageStyles.navText}>Categories</Text>
                </TouchableOpacity>

                <TouchableOpacity style={HomepageStyles.navItem} onPress={() => navigation.navigate('Favorites')}>
                    <Text style={HomepageStyles.navEmoji}>❤️</Text>
                    <Text style={HomepageStyles.navText}>Favorites</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default Homepage;