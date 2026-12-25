import { useMemo, useState } from "react";
import "./App.css";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router-dom";
import FavoritesPage from "./pages/FavoritesPage";
import RecipePage from "./pages/RecipePage";
import NotFoundPage from "./pages/NotFoundPage";
import useFetch from "./hooks/useFetch";
import { useFavorites } from "./context/FavoritesContext";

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
  const { favorites, toggleFavorite } = useFavorites();
  const favoriteIds = new Set(favorites.map((item) => item.id));

  const [filters, setFilters] = useState({
    query: "",
    category: "All categories",
  });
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
                  onToggleFavorite={(id) => toggleFavorite(filtered.find((r) => r.id === id))}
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
