import { useMemo, useState } from "react";
import "./App.css";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router-dom";
import FavoritesPage from "./pages/FavoritesPage";
import RecipePage from "./pages/RecipePage";
import NotFoundPage from "./pages/NotFoundPage";
import ContactPage from "./pages/ContactPage";
import useFetch from "./hooks/useFetch";
import { useFavorites } from "./context/FavoritesContext";

function filterRecipes(recipes, query) {
  const normalizedQuery = query.trim().toLowerCase();

  return recipes.filter((recipe) => {
    const matchesQuery =
      !normalizedQuery ||
      `${recipe.title} ${recipe.category}`
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesQuery;
  });
}

function App() {
  const { favorites, toggleFavorite } = useFavorites();
  const favoriteIds = new Set(favorites.map((item) => item.id));

  const [filters, setFilters] = useState({
    query: "",
    category: "All categories",
  });
  const [visibleRecommended, setVisibleRecommended] = useState(8);

  const isAllCategories = filters.category === "All categories";
  let url;

  if (isAllCategories) {
    url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(filters.query)}`;
  } else {
    url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(filters.category)}`;
  }

  const { data, loading, error } = useFetch(url);

  const filtered = useMemo(() => {
    const recipes = (data?.meals ?? []).map((meal) => ({
      id: meal.idMeal,
      title: meal.strMeal,
      category: meal.strCategory ?? filters.category,
      image: meal.strMealThumb,
      rating: 3.5 + (Number(meal.idMeal) % 16) / 10,
    }));
    return filterRecipes(recipes, filters.query);
  }, [data, filters]);

  const filteredPopular = filtered.slice(0, 8);
  const filteredRecommended = filtered.slice(8);

  function handleSearch(nextFilters) {
    setFilters(nextFilters);
    setVisibleRecommended(8);
  }

  return (
    <Layout onSearch={handleSearch}>
      <Routes>
        <Route
          path="/"
          element={
            loading ? (
              <p className="state-message">Loading...</p>
            ) : error ? (
              <p role="alert" className="state-message">
                {error}
              </p>
            ) : filtered.length === 0 ? (
              <p className="state-message">Recipes not found</p>
            ) : (
              <HomePage
                popularRecipes={filteredPopular}
                recommendedRecipes={filteredRecommended.slice(
                  0,
                  visibleRecommended,
                )}
                favoriteIds={favoriteIds}
                onToggleFavorite={(id) =>
                  toggleFavorite(filtered.find((r) => r.id === id))
                }
                onLoadMore={() => setVisibleRecommended((count) => count + 4)}
                hasMore={visibleRecommended < filteredRecommended.length}
              />
            )
          }
        />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/recipes/:id" element={<RecipePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
