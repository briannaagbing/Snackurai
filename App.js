import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from './Screens/SplashScreen';
import Homepage from './Screens/Homepage';
import Categories from './Screens/Categories';
import Favorites from './Screens/Favorites';
import NavigationStyles from './Styles/AppStyles';
import Breakfast from './Screens/Breakfast';
import RiceBowl from './Screens/RiceBowl';
import Ramen from './Screens/Ramen';
import QuickSnacks from './Screens/QuickSnacks';
import SideDishes from './Screens/SideDishes';
import Desserts from './Screens/Desserts';
import Drinks from './Screens/Drinks';
import RecipeDetail from './Screens/RecipeDetail';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={NavigationStyles}>
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Home" 
          component={Homepage} 
          options={{ title: 'Snackurai 🥢', headerBackVisible: false }} 
        
        />
        <Stack.Screen 
          name="Categories" 
          component={Categories} 
          options={{ title: 'Snackurai 🥢', headerBackVisible: false }} 
        />
        <Stack.Screen 
          name="Favorites" 
          component={Favorites} 
          options={{ title: 'Snackurai 🥢', headerBackVisible: false }} 
        />
        <Stack.Screen name="Breakfast" component={Breakfast} options={{ title: 'Snackurai 🥢' }} />
        <Stack.Screen name="RiceBowl" component={RiceBowl} options={{ title: 'Snackurai 🥢' }} />
        <Stack.Screen name="Ramen" component={Ramen} options={{ title: 'Snackurai 🥢' }} />
        <Stack.Screen name="QuickSnacks" component={QuickSnacks} options={{ title: 'Snackurai 🥢' }} />
        <Stack.Screen name="SideDishes" component={SideDishes} options={{ title: 'Snackurai 🥢' }} />
        <Stack.Screen name="Desserts" component={Desserts} options={{ title: 'Snackurai 🥢' }} />
        <Stack.Screen name="Drinks" component={Drinks} options={{ title: 'Snackurai 🥢' }} />
        <Stack.Screen name="RecipeDetail" component={RecipeDetail} options={{ title: 'Recipe Details 📋' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
