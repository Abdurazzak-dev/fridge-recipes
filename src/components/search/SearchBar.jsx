import "./SearchBar.css";
import { useState, useEffect, useRef } from "react";
import searchIcon from "../../assets/li_search.png";
import CategorySelect from "./CategorySelect";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export default function SearchBar() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(
    searchParams.get("category") ?? "All categories",
  );

  const navigate = useNavigate();
  const location = useLocation();
  const timerRef = useRef(null);

  function goToRecipes(nextQuery, nextCategory) {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextCategory !== "All categories") params.set("category", nextCategory);

    navigate(`/recipes?${params}`, {
      replace: location.pathname === "/recipes",
    });
  }

  function handleQueryChange(e) {
    const value = e.target.value;
    setQuery(value);

    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      goToRecipes(value, category);
    }, 500);
  }

  function handleCategoryChange(nextCategory) {
    setCategory(nextCategory);
    clearTimeout(timerRef.current);
    goToRecipes(query, nextCategory);
  }

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <form
      className="search-form"
      onSubmit={(e) => {
        e.preventDefault();
        clearTimeout(timerRef.current);
        goToRecipes(query, category);
      }}
    >
      <CategorySelect value={category} onChange={handleCategoryChange} />
      <input
        type="text"
        placeholder="Search for recipes..."
        value={query}
        onChange={handleQueryChange}
        aria-label="Search for recipes"
      />
      <button type="submit" className="search-submit" aria-label="Search">
        <img src={searchIcon} alt="" />
      </button>
    </form>
  );
}
