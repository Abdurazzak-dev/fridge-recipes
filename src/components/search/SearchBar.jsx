import "./SearchBar.css";
import { useState } from "react";
import searchIcon from "../../assets/li_search.png";
import CategorySelect from "./CategorySelect";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");

  return (
    <form
      className="search-form"
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (category !== "All categories") params.set("category", category);
        navigate(`/recipes?${params}`);
      }}
    >
      <CategorySelect value={category} onChange={setCategory} />
      <input
        type="text"
        placeholder="Search for recipes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search for recipes"
      />
      <button type="submit" className="search-submit" aria-label="Search">
        <img src={searchIcon} alt="" />
      </button>
    </form>
  );
}
