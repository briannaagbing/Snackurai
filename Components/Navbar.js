import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../Styles/RecipeStyles';

const Navbar = ({ navigation }) => {
    return (
        <View style={styles.navbar}>
            <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
                <Text style={styles.navEmoji}>🏠</Text>
                <Text style={styles.navText}>Home</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Categories')}>
                <Text style={styles.navEmoji}>🍱</Text>
                <Text style={styles.navText}>Categories</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Favorites')}>
                <Text style={styles.navEmoji}>❤️</Text>
                <Text style={styles.navText}>Favorites</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Navbar;
