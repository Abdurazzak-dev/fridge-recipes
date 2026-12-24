import { useMemo, useState } from "react";
import "./App.css";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router-dom";
import FavoritesPage from "./pages/FavoritesPage";
import RecipePage from "./pages/RecipePage";
import NotFoundPage from "./pages/NotFoundPage";
import useFetch from "./hooks/useFetch";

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
  "Chicken",
  "Beef",
  "Seafood",
  "Vegetarian",
  "Dessert",
];

function App() {
  const [filters, setFilters] = useState({
    query: "",
    category: "All categories",
  });
  const [favoriteIds, setFavoriteIds] = useState(() => new Set());
  const [visibleRecommended, setVisibleRecommended] = useState(8);

  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(filters.query)}`;
  const { data, loading, error } = useFetch(url);

  const filtered = useMemo(() => {
    const recipes = (data?.meals ?? []).map((meal) => ({
      id: meal.idMeal,
      title: meal.strMeal,
      category: meal.strCategory,
      image: meal.strMealThumb,
      rating: 3.5 + (Number(meal.idMeal) % 16) / 10,
    }));
    return filterRecipes(recipes, filters.query, filters.category);
  }, [data, filters]);

  const filteredPopular = filtered.slice(0, 8);
  const filteredRecommended = filtered.slice(8);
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
            loading ? (
              <p>Загрузка...</p>
            ) : error ? (
              <p role="alert">{error}</p>
            ) : filtered.length === 0 ? (
              <p>Ничего не найдено</p>
            ) : (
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
            )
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
