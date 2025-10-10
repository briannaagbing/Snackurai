import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HomepageStyles } from '../Styles/HomepageStyles'; 

const Homepage = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.headerContainer}>
                    <Text style={styles.title}>Welcome to Snackurai 🥢</Text>
                    <Text style={styles.subtitle}>
                        Discover your next favorite Japanese recipe!
                    </Text>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>🍱 Categories</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
                        <Text style={HomepageStyles.seeAll}>See All →</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.categoryRow}>
                    <TouchableOpacity
                        style={styles.categoryCard}
                        onPress={() => navigation.navigate('Breakfast')}
                    >
                        <Text style={styles.categoryEmoji}>🍳</Text>
                        <Text style={styles.categoryText}>Breakfast</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.categoryCard}
                        onPress={() => navigation.navigate('RiceBowl')}
                    >
                        <Text style={styles.categoryEmoji}>🍚</Text>
                        <Text style={styles.categoryText}>Rice Bowl</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.featuredSection}>
                    <Text style={styles.sectionTitle}>Featured Recipes 👨🏻‍🍳</Text>
                </View>

                <View style={styles.featuredContainer}>
                    <Image
                        source={require('../Assets/misosoup.jpg')}
                        style={styles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={styles.featuredTextContainer}>
                        <Text style={styles.featuredText}>🍲 Miso Soup</Text>
                    </View>
                </View>

                <View style={styles.featuredContainer}>
                    <Image
                        source={require('../Assets/gyudon.jpg')}
                        style={styles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={styles.featuredTextContainer}>
                        <Text style={styles.featuredText}>🥩 Gyudon</Text>
                    </View>
                </View>

                <View style={styles.featuredContainer}>
                    <Image
                        source={require('../Assets/shoyuramen.jpg')}
                        style={styles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={styles.featuredTextContainer}>
                        <Text style={styles.featuredText}>🍜 Shoyu Ramen</Text>
                    </View>
                </View>

                <View style={styles.featuredContainer}>
                    <Image
                        source={require('../Assets/takoyaki.jpg')}
                        style={styles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={styles.featuredTextContainer}>
                        <Text style={styles.featuredText}>🐙 Takoyaki</Text>
                    </View>
                </View>

                <View style={styles.featuredContainer}>
                    <Image
                        source={require('../Assets/tamagoyaki.jpg')}
                        style={styles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={styles.featuredTextContainer}>
                        <Text style={styles.featuredText}>🥚 Tamagoyaki</Text>
                    </View>
                </View>

                <View style={styles.featuredContainer}>
                    <Image
                        source={require('../Assets/namachoco.jpg')}
                        style={styles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={styles.featuredTextContainer}>
                        <Text style={styles.featuredText}>🍫 Nama Chocolate</Text>
                    </View>
                </View>

                <View style={styles.featuredContainer}>
                    <Image
                        source={require('../Assets/matchalatte.jpg')}
                        style={styles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={styles.featuredTextContainer}>
                        <Text style={styles.featuredText}>🍵 Matcha Latte</Text>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.navbar}>
                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navEmoji}>🏠</Text>
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={HomepageStyles.navItem}
                    onPress={() => navigation.navigate('Categories')}
                >
                    <Text style={HomepageStyles.navEmoji}>🍱</Text>
                    <Text style={HomepageStyles.navText}>Categories</Text>
                </TouchableOpacity>

                <TouchableOpacity style={HomepageStyles.navItem}>
                    <Text style={HomepageStyles.navEmoji}>➕</Text>
                    <Text style={HomepageStyles.navText}>Add Recipe</Text>
                </TouchableOpacity>

                <TouchableOpacity style={HomepageStyles.navItem}>
                    <Text style={HomepageStyles.navEmoji}>❤️</Text>
                    <Text style={HomepageStyles.navText}>Favorites</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default Homepage;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 100,
        paddingTop: 20,
    },
    headerContainer: {
        backgroundColor: '#FBEAEA',
        borderRadius: 20,
        paddingVertical: 25,
        paddingHorizontal: 20,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 5,
        elevation: 3,
        marginBottom: 25,
    },
    title: {
        color: '#B04646',
        fontSize: 26,
        fontWeight: '800',
        marginBottom: 6,
    },
    subtitle: {
        color: '#7A3E3E',
        fontSize: 16,
        fontWeight: '400',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    sectionTitle: {
        color: '#B04646',
        fontSize: 18,
        fontWeight: '700',
    },
    seeAll: {
        color: '#B04646',
        fontSize: 14,
        fontWeight: '500',
    },
    categoryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'stretch',
        marginBottom: 35,
        gap: 8,
    },
    categoryCard: {
        flex: 1,
        backgroundColor: '#B04646',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 35,
        marginHorizontal: 4,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
    },
    categoryEmoji: {
        fontSize: 34,
        marginBottom: 6,
    },
    categoryText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 16,
        textAlign: 'center',
    },
    featuredSection: {
        marginTop: 10,
        marginBottom: 10,
    },
    featuredContainer: {
        marginTop: 15, 
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: '#FFF',
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
    },
    featuredImage: {
        width: '100%',
        height: 300,
    },
    featuredTextContainer: {
        backgroundColor: '#B04646',
        paddingVertical: 12,
        alignItems: 'center',
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
    },
    featuredText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 16,
    },
    navbar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#B04646',
        height: 70,
    },
    navItem: {
        alignItems: 'center',
    },
    navEmoji: {
        fontSize: 20,
        color: '#FFFFFF',
    },
    navText: {
        color: '#FFFFFF',
        fontSize: 12,
    },
});
