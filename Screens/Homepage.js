import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, TextInput, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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

const recipes = [
    {
        // breakfast
        id: '1',
        name: '🍲 Miso Soup',
        time: '15 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2022/06/Miso-Soup-8271-II.jpg' },
            { uri: 'https://cdn.prod.website-files.com/654369dcffba1c0eb478187e/6744c11ba2a2a596d59e1457d3_IMG_1917.jpeg' },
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

    // rice bowls
    {
        id: '1',
        name: '🥩 Gyudon ',
        time: '25–30 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2024/11/Gyudon-7476-II-1024x1536.jpg' },
            { uri: 'https://thedomesticman.com/wp-content/uploads/2016/09/img_9926.jpg' },
            { uri: 'https://christieathome.com/wp-content/uploads/2025/04/Gyudon13.jpg' }
        ],
        description: 'Japanese Beef Rice Bowl, a hearty bowl of rice topped with thinly sliced beef and onions simmered in a savory-sweet sauce.',
        ingredients: [
            '200 g thinly sliced beef (ribeye or chuck, sukiyaki cut)',
            '1 small onion (thinly sliced)',
            '1/2 cup dashi stock (or water + 1/2 tsp dashi powder)',
            '2 tbsp soy sauce',
            '2 tbsp mirin',
            '1 tbsp sake',
            '1 tbsp sugar',
            '2 bowls cooked Japanese rice',
            'Pickled red ginger & green onions (for topping)',
        ],
        steps: [
            'Slice onion thinly and set aside.',
            'In a pan, combine dashi, soy sauce, mirin, sake, and sugar.',
            'Bring to a gentle boil and add onions. Simmer 5–7 minutes until soft.',
            'Add beef and simmer until cooked and tender.',
            'Serve hot over steamed rice, topped with ginger and green onions.',
        ],
    },
    {
        id: '2',
        name: '🍗 Oyakodon',
        time: '20–25 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2022/10/Oyakodon-0595-II-1024x1536.jpg' },
            { uri: 'https://int.japanesetaste.com/cdn/shop/articles/how-to-make-oyakodon-chicken-and-egg-rice-bowl-at-home-japanese-taste.jpg?v=1737982261&width=5760' },
            { uri: 'https://www.okonomikitchen.com/wp-content/uploads/2024/09/oyakodon-recipe-Japanese-chicken-and-egg-rice-bowl.jpg' }
        ],
        description: 'Chicken and Egg Rice Bowl, a comforting bowl of rice topped with chicken, onions, and eggs simmered in a savory sauce.',
        ingredients: [
            '1 chicken thigh (cut bite-sized)',
            '1/2 onion (thinly sliced)',
            '2 large eggs',
            '1/2 cup dashi stock',
            '2 tbsp soy sauce',
            '2 tbsp mirin',
            '1 tbsp sake',
            '1 tsp sugar',
            '2 bowls steamed rice',
            'Green onions for garnish',
        ],
        steps: [
            'Simmer dashi, soy sauce, mirin, sake, and sugar in a small pan.',
            'Add onion and cook 3–4 minutes until soft.',
            'Add chicken and simmer until cooked.',
            'Lightly beat eggs and pour 2/3 over the chicken. Cover 1–2 min.',
            'Add remaining egg, cover again for 30 sec, then pour over rice.',
        ],
    },
    {
        id: '3',
        name: '🐷 Katsudon',
        time: '30–35 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2025/02/Katsudon-Pork-Cutlet-Rice-Bowl-0402-II-1024x1536.jpg' },
            { uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Katsudon_001.jpg/1200px-Katsudon_001.jpg' },
            { uri: 'https://sudachirecipes.com/wp-content/uploads/2020/04/katsudon-sqr.jpg' }
        ],
        description: 'Pork Cutlet Bowl, A delicious rice bowl topped with a crispy pork cutlet simmered in a savory-sweet sauce with onions and eggs.',
        ingredients: [
            '1 pork loin (150–200 g)',
            'Salt & pepper',
            'Flour, beaten egg, panko (for coating)',
            'Oil for frying',
            '1/2 onion (sliced)',
            '1/2 cup dashi stock',
            '2 tbsp soy sauce',
            '1 tbsp mirin',
            '1 tbsp sake',
            '1 tsp sugar',
            '2 eggs (lightly beaten)',
        ],
        steps: [
            'Season pork, coat in flour, egg, and panko. Fry until golden.',
            'Simmer onion with dashi, soy sauce, mirin, sake, and sugar.',
            'Place tonkatsu on top, pour beaten eggs over, and cover 1–2 min.',
            'Serve over rice with green onions or mitsuba.',
        ],
    },
    {
        id: '4',
        name: '🐟 Sake Don',
        time: '15–20 minutes',
        servings: '1–2',
        images: [
            { uri: 'https://sudachirecipes.com/wp-content/uploads/2020/01/salmon-sashimi-bowl-sq.jpg' },
            { uri: 'https://i0.wp.com/unfussyepicure.com/wp-content/uploads/2015/04/sake-don-1.jpg?fit=1200%2C900&ssl=1' },
            { uri: 'https://preview.redd.it/qhseu4dcp6q11.jpg?width=1080&crop=smart&auto=webp&s=f62c08da0462e738235c7a85a2ca27f6c9a85c56' }
        ],
        description: 'Salmon Sashimi Rice Bowl, A simple and fresh rice bowl topped with slices of raw salmon, nori, and a drizzle of soy sauce and sesame oil.',
        ingredients: [
            '1 cup cooked sushi rice',
            '100 g salmon (grilled or sashimi-grade)',
            '1/2 sheet nori (shredded)',
            '1 tsp soy sauce',
            '1/2 tsp sesame oil',
            'Avocado or cucumber (optional)',
        ],
        steps: [
            'Place rice in a bowl and sprinkle nori.',
            'Arrange salmon slices on top.',
            'Drizzle soy sauce and sesame oil.',
            'Add avocado or cucumber if desired.',
            'Serve with wasabi and pickled ginger.',
        ],
    },
    {
        id: '5',
        name: '🍆 Soy-Glazed Eggplant Donburi',
        time: '30 minutes',
        servings: '2',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2020/04/Soy-Glazed-Eggplant-Donburi-0772-I.jpg' },
            { uri: 'https://d1yfn1dfres2va.cloudfront.net/012/d7/46/d746ce0eb17b3680857f2d34c41974b1_social01.jpg' },
            { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpvp8uTbMGqi4wz9210lRckKnGIhG5BGDVxA&s' }
        ],
        description: 'A savory and satisfying rice bowl topped with tender eggplant glazed in a flavorful soy-based sauce, garnished with green onions and sesame seeds.',
        ingredients: [
            '2 medium Japanese or Chinese eggplants (or 1 large globe eggplant)',
            '2 tbsp vegetable oil (or sesame oil for more flavor)',
            'Salt (to taste)',
            '2 tbsp soy sauce',
            '1 tbsp mirin (or 1 tbsp honey + 1 tsp rice vinegar as a substitute)',
            '1 tbsp sake (optional; or replace with water)',
            '1 tsp sugar',
            '1 tsp grated ginger (optional)',
            '1 tsp cornstarch mixed with 2 tsp water (optional, for thickening)',
            '2 cups cooked Japanese rice',
            '1 green onion, finely sliced',
            '1 tsp sesame seeds',
            'Optional: pickled ginger or nori strips for garnish',
        ],
        steps: [
            'Cut eggplants into bite-sized wedges or half-moon slices. Lightly salt and let sit for 5 minutes, then pat dry.',
            'In a small bowl, mix soy sauce, mirin, sake, sugar, and grated ginger. Add cornstarch slurry if you prefer a thicker glaze.',
            'Heat oil in a skillet over medium-high heat. Cook the eggplant for 5–7 minutes, turning until tender and golden.',
            'Pour the soy glaze over the eggplant and stir until coated and slightly thickened (1–2 minutes).',
            'Serve over warm rice. Garnish with green onions, sesame seeds, and optional pickled ginger or nori strips.',
            'Enjoy warm and savory!',
        ],
    },

    // ramen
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

    // quick snacks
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

    // side dishes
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

    // desserts
    {
        id: '1',
        name: 'Nama Chocolate',
        prepTime: '10 minutes',
        chillTime: '4 hours',
        servings: '16-20 pieces',
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2019/02/Nama-Chocolate-II.jpg' },
            { uri: 'https://zhangcatherine.com/wp-content/uploads/2022/05/nama-choc.jpg' },
            { uri: 'https://roycechocolate.com/cdn/shop/products/Nama-aulait_8a709c6c-ae2f-409e-a3b3-08d9512c82a4.jpg?v=1626991360&width=2048' }
        ],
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
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2024/12/Japanese-Cheesecake-4671-2024-NEW-II-768x1152.jpg' },
            { uri: 'https://static1.squarespace.com/static/614a009b2cb9af680ff625f7/614cda1e86e58413fcb345b3/61647e0585641308e206a77b/1756743945800/Japanese+Cheesecake+-+1.jpeg?format=1500w' },
            { uri: 'https://assets.epicurious.com/photos/628d02aef79b073d2fe4e130/4:3/w_2488,h_1866,c_limit/Japanese%20Cheesecake%E2%80%94RECIPE.jpg' }
        ],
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
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2020/01/Candied-Sweet-Potatoes-7869-II.jpg' },
            { uri: 'https://sudachirecipes.com/wp-content/uploads/2022/10/daigaku-imo.jpg' },
            { uri: 'https://www.okonomikitchen.com/wp-content/uploads/2021/01/daigaku-imo-recipe-1-of-1.jpg' }
        ],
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
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2018/02/Purin-Dora-II.jpg' },
            { uri: 'https://www.foodelicacy.com/wp-content/uploads/2023/04/dorayaki-red-bean-pancakes-1.jpg' },
            { uri: 'https://www.thespruceeats.com/thmb/-xseebOwSzkn4MRb2h24jle_Se4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/japanese-dorayaki-recipe-2031077-hero-01-892a9d5eea884bc28858914ba9d80429.jpg' }
        ],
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
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2020/03/Warabi-Mochi-1599-II-768x1152.jpg' },
            { uri: 'https://tastesbetterfromscratch.com/wp-content/uploads/2020/12/Mochi-Ice-Cream-8.jpg' },
            { uri: 'https://www.wandercooks.com/wp-content/uploads/2022/10/daifuku-mochi-recipe-ft-1.jpg' }
        ],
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
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2021/08/Green-Tea-Ice-Cream-0120-II-760x1140.jpg' },
            { uri: 'https://www.allrecipes.com/thmb/totJUia-TjrmF6VnYGHOM5hVjqQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/241759-matcha-green-tea-ice-cream-VAT-003-4x3-01closeup-692d327cc2174abb84b440568f61e29a.jpg' },
            { uri: 'https://www.thespruceeats.com/thmb/uXJIpnsD8coT0fLfdiO0lqsDe7I=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/green-tea-matcha-ice-cream-2031118-hero-01-14e95fdc74154590b112b62048ba8f67.jpg' }
        ],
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
        images: [
            { uri: 'https://www.justonecookbook.com/wp-content/uploads/2024/11/Fluffy-Japanese-Souffle-Pancakes-9319-II-760x1140.jpg' },
            { uri: 'https://www.mochimommy.com/wp-content/uploads/2023/02/DSC05749.jpg' },
            { uri: 'https://food.fnr.sndimg.com/content/dam/images/food/fullset/2017/4/7/0/FNK_Fluffy-Japanese-Pancakes-H_s4x3.jpg.rend.hgtvcom.1280.960.suffix/1491598033896.webp' }
        ],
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

    // drinks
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

const Homepage = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const allItems = [...categories.map(c => ({ ...c, type: 'category' })), ...recipes.map(r => ({ ...r, type: 'recipe' }))];
    const filteredItems = searchQuery ? allItems.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase())) : [];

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
                            onPress={() => {
                                if (item.type === 'category') {
                                    navigation.navigate(item.screen);
                                } else {
                                    navigation.navigate('RecipeDetail', { recipe: item });
                                }
                            }}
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