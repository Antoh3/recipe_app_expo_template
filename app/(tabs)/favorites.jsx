import { View, Text, Alert, ScrollView, TouchableOpacity, FlatList } from "react-native";
import { useClerk, useUser } from "@clerk/clerk-expo";
import { useEffect, useState } from "react";
import { API_URL } from "../../constants/api";
import { favoritesStyles } from "../../assets/styles/favorites.styles";
import { COLORS } from "../../constants/colors";
import { Ionicons } from "@expo/vector-icons";
import RecipeCard from "../../components/RecipeCard";
import NoFavoritesFound from "../../components/NoFavoritesFound";
import LoadingSpinner from "../../components/LoadingSpinner";

const FavoritesScreen = () => {
  const { signOut } = useClerk();
  const { user } = useUser();
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const loadFavorites = async () => {
  //     try {
  //       const response = await fetch(`${API_URL}/favorites/${user.id}`);
  //       if (!response.ok) throw new Error("Failed to fetch favorites");

  //       const favorites = await response.json();

  //       // transform the data to match the RecipeCard component's expected format
  //       const transformedFavorites = favorites.map((favorite) => ({
  //         ...favorite,
  //         id: favorite.recipeId,
  //       }));

  //       setFavoriteRecipes(transformedFavorites);
  //     } catch (error) {
  //       console.log("Error loading favorites", error);
  //       Alert.alert("Error", "Failed to load favorites");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   loadFavorites();
  // }, [user.id]);


  useEffect(() => {
    const loadFavorites = async () => {
      try {
        // DUMMY FAVORITES (20 items)
        const favorites = [
          {
            recipeId: 1,
            title: "Spicy Chicken Wings",
            image: "https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg",
            description: "Crispy wings tossed in hot spicy sauce.",
          },
          {
            recipeId: 2,
            title: "Beef Burger Deluxe",
            image: "https://images.pexels.com/photos/1639563/pexels-photo-1639563.jpeg",
            description: "Juicy grilled beef burger with melted cheese.",
          },
          {
            recipeId: 3,
            title: "Creamy Pasta Alfredo",
            image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
            description: "Rich and creamy fettuccine alfredo sauce.",
          },
          {
            recipeId: 4,
            title: "Fruit Salad Bowl",
            image: "https://images.pexels.com/photos/594563/pexels-photo-594563.jpeg",
            description: "Refreshing seasonal fruit mix.",
          },
          {
            recipeId: 5,
            title: "Grilled Salmon",
            image: "https://images.pexels.com/photos/3296271/pexels-photo-3296271.jpeg",
            description: "Perfectly grilled salmon with herbs.",
          },
          {
            recipeId: 6,
            title: "Avocado Toast",
            image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
            description: "Toasted bread topped with smashed avocado.",
          },
          {
            recipeId: 7,
            title: "Chocolate Cake Slice",
            image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
            description: "Moist chocolate cake with creamy frosting.",
          },
          {
            recipeId: 8,
            title: "Chicken Fried Rice",
            image: "https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg",
            description: "Stir-fried rice with chicken and vegetables.",
          },
          {
            recipeId: 9,
            title: "Vegetable Pizza",
            image: "https://images.pexels.com/photos/4109084/pexels-photo-4109084.jpeg",
            description: "Cheesy pizza topped with fresh veggies.",
          },
          {
            recipeId: 10,
            title: "Sushi Platter",
            image: "https://images.pexels.com/photos/3577561/pexels-photo-3577561.jpeg",
            description: "Delicious assorted sushi rolls.",
          },
          {
            recipeId: 11,
            title: "BBQ Ribs",
            image: "https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg",
            description: "Slow-cooked tender ribs with BBQ sauce.",
          },
          {
            recipeId: 12,
            title: "Pancakes Stack",
            image: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg",
            description: "Fluffy pancakes drizzled with maple syrup.",
          },
          {
            recipeId: 13,
            title: "Chicken Caesar Salad",
            image: "https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg",
            description: "Lettuce, parmesan and chicken strips.",
          },
          {
            recipeId: 14,
            title: "Tacos Trio",
            image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
            description: "Mini tacos with beef, cheese and salsa.",
          },
          {
            recipeId: 15,
            title: "Strawberry Milkshake",
            image: "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg",
            description: "Creamy shake topped with whipped cream.",
          },
          {
            recipeId: 16,
            title: "Grilled Chicken Wrap",
            image: "https://images.pexels.com/photos/4611982/pexels-photo-4611982.jpeg",
            description: "Chicken wrap with veggies and sauce.",
          },
          {
            recipeId: 17,
            title: "Pepperoni Pizza",
            image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg",
            description: "Classic pepperoni and cheese pizza.",
          },
          {
            recipeId: 18,
            title: "Blueberry Muffins",
            image: "https://images.pexels.com/photos/461419/pexels-photo-461419.jpeg",
            description: "Fresh muffins packed with blueberries.",
          },
          {
            recipeId: 19,
            title: "Chicken Biryani",
            image: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg",
            description: "Fragrant rice with seasoned chicken.",
          },
          {
            recipeId: 20,
            title: "Vanilla Ice Cream",
            image: "https://images.pexels.com/photos/461430/pexels-photo-461430.jpeg",
            description: "Smooth and creamy vanilla scoop.",
          },
        ];

        const transformedFavorites = favorites.map((item) => ({
          ...item,
          id: item.recipeId,
        }));

        setFavoriteRecipes(transformedFavorites);
      } catch (error) {
        console.log("Error loading favorites", error);
        Alert.alert("Error", "Failed to load favorites");
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  const handleSignOut = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: signOut },
    ]);
  };

  if (loading) return <LoadingSpinner message="Loading your favorites..." />;

  return (
    <View style={favoritesStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={favoritesStyles.header}>
          <Text style={favoritesStyles.title}>Favorites</Text>
          <TouchableOpacity style={favoritesStyles.logoutButton} onPress={handleSignOut}>
            <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <View style={favoritesStyles.recipesSection}>
          <FlatList
            data={favoriteRecipes}
            renderItem={({ item }) => <RecipeCard recipe={item} />}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={favoritesStyles.row}
            contentContainerStyle={favoritesStyles.recipesGrid}
            scrollEnabled={false}
            ListEmptyComponent={<NoFavoritesFound />}
          />
        </View>
      </ScrollView>
    </View>
  );
};
export default FavoritesScreen;
