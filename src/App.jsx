import { useMemo, useState } from "react";
import "./App.css";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import pastaImage from "./assets/food/pasta.jpg";
import soupImage from "./assets/food/noodle-soup.jpg";
import saladImage from "./assets/food/caesar-salad.jpg";
import chickenImage from "./assets/food/chicken-greens.jpg";
import steakImage from "./assets/food/steak-vegetables.jpg";
import gnocchiImage from "./assets/food/gnocchi.jpg";
import { Routes, Route } from "react-router-dom";
import FavoritesPage from "./pages/FavoritesPage";
import RecipePage from "./pages/RecipePage";
import NotFoundPage from "./pages/NotFoundPage";

const popularRecipes = [
  {
    id: "pasta-1",
    title: "Rustic tomato pasta",
    category: "Pasta",
    image: pastaImage,
    minutes: 40,
    rating: 4.8,
    comments: 18,
  },
  {
    id: "soup-1",
    title: "Spicy noodle bowl",
    category: "Noodles",
    image: soupImage,
    minutes: 30,
    rating: 4.7,
    comments: 12,
  },
  {
    id: "salad-1",
    title: "Garden chicken salad",
    category: "Salad",
    image: saladImage,
    minutes: 25,
    rating: 4.9,
    comments: 24,
  },
  {
    id: "chicken-1",
    title: "Crispy greens & chicken",
    category: "Chicken",
    image: chickenImage,
    minutes: 35,
    rating: 4.6,
    comments: 9,
  },
  {
    id: "pasta-2",
    title: "Pasta with herbs",
    category: "Pasta",
    image: pastaImage,
    minutes: 40,
    rating: 4.8,
    comments: 18,
  },
  {
    id: "soup-2",
    title: "Warming noodle soup",
    category: "Noodles",
    image: soupImage,
    minutes: 30,
    rating: 4.7,
    comments: 12,
  },
  {
    id: "salad-2",
    title: "Fresh Caesar salad",
    category: "Salad",
    image: saladImage,
    minutes: 25,
    rating: 4.9,
    comments: 24,
  },
  {
    id: "chicken-2",
    title: "Herby chicken plate",
    category: "Chicken",
    image: chickenImage,
    minutes: 35,
    rating: 4.6,
    comments: 9,
  },
];

const recommendedRecipes = [
  {
    id: "rec-soup-1",
    title: "Thai noodle soup",
    category: "Noodles",
    image: soupImage,
    minutes: 30,
    rating: 4.9,
    comments: 32,
  },
  {
    id: "rec-chicken-1",
    title: "Grilled chicken salad",
    category: "Chicken",
    image: chickenImage,
    minutes: 35,
    rating: 4.8,
    comments: 27,
  },
  {
    id: "rec-steak-1",
    title: "Steak with garden greens",
    category: "Dinner",
    image: steakImage,
    minutes: 45,
    rating: 4.9,
    comments: 21,
  },
  {
    id: "rec-gnocchi-1",
    title: "Creamy spinach gnocchi",
    category: "Vegetarian",
    image: gnocchiImage,
    minutes: 25,
    rating: 4.7,
    comments: 16,
  },
  {
    id: "rec-pasta-1",
    title: "Rustic tomato pasta",
    category: "Pasta",
    image: pastaImage,
    minutes: 40,
    rating: 4.8,
    comments: 18,
  },
  {
    id: "rec-salad-1",
    title: "Classic Caesar salad",
    category: "Salad",
    image: saladImage,
    minutes: 25,
    rating: 4.9,
    comments: 24,
  },
  {
    id: "rec-chicken-2",
    title: "Roasted chicken greens",
    category: "Chicken",
    image: chickenImage,
    minutes: 35,
    rating: 4.6,
    comments: 9,
  },
  {
    id: "rec-gnocchi-2",
    title: "Spinach & walnut gnocchi",
    category: "Vegetarian",
    image: gnocchiImage,
    minutes: 25,
    rating: 4.7,
    comments: 16,
  },
  {
    id: "rec-steak-2",
    title: "Sunday steak dinner",
    category: "Dinner",
    image: steakImage,
    minutes: 45,
    rating: 4.9,
    comments: 21,
  },
  {
    id: "rec-soup-2",
    title: "Noodles with fresh herbs",
    category: "Noodles",
    image: soupImage,
    minutes: 30,
    rating: 4.7,
    comments: 12,
  },
  {
    id: "rec-pasta-2",
    title: "Pappardelle with tomato",
    category: "Pasta",
    image: pastaImage,
    minutes: 40,
    rating: 4.8,
    comments: 18,
  },
  {
    id: "rec-salad-2",
    title: "A bright lunch salad",
    category: "Salad",
    image: saladImage,
    minutes: 25,
    rating: 4.8,
    comments: 14,
  },
];

function filterRecipes(recipes, query, category) {
  const normalizedQuery = query.trim().toLowerCase();

  return recipes.filter((recipe) => {
    const matchesQuery =
      !normalizedQuery ||
      `${recipe.title} ${recipe.category}`
        .toLowerCase()
        .includes(normalizedQuery);
    const matchesCategory =
      category === "All categories" ||
      recipe.category.toLowerCase() === category.toLowerCase();

    return matchesQuery && matchesCategory;
  });
}

const categories = [
  "All categories",
  "Pasta",
  "Noodles",
  "Salad",
  "Chicken",
  "Dinner",
  "Vegetarian",
];

function App() {
  const [filters, setFilters] = useState({
    query: "",
    category: "All categories",
  });
  const [favoriteIds, setFavoriteIds] = useState(() => new Set());
  const [visibleRecommended, setVisibleRecommended] = useState(8);

  const filteredPopular = useMemo(
    () => filterRecipes(popularRecipes, filters.query, filters.category),
    [filters],
  );
  const filteredRecommended = useMemo(
    () => filterRecipes(recommendedRecipes, filters.query, filters.category),
    [filters],
  );

  function toggleFavorite(recipeId) {
    setFavoriteIds((currentFavorites) => {
      const nextFavorites = new Set(currentFavorites);

      if (nextFavorites.has(recipeId)) {
        nextFavorites.delete(recipeId);
      } else {
        nextFavorites.add(recipeId);
      }

      return nextFavorites;
    });
  }

  function handleSearch(nextFilters) {
    setFilters(nextFilters);
    setVisibleRecommended(8);
  }

  return (
    <Layout onSearch={handleSearch} categories={categories}>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              popularRecipes={filteredPopular}
              recommendedRecipes={filteredRecommended.slice(
                0,
                visibleRecommended,
              )}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
              onLoadMore={() => setVisibleRecommended((count) => count + 4)}
              hasMore={visibleRecommended < filteredRecommended.length}
            />
          }
        />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/recipes/:id" element={<RecipePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
