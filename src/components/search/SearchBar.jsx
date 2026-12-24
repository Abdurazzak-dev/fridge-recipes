import './SearchBar.css';
import { useState } from 'react';
import searchIcon from '../../assets/li_search.png';
import CategorySelect from './CategorySelect';

export default function SearchBar({ onSearch, categories }) {

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  return (
    <form className="search-form" onSubmit={(e) => {
      e.preventDefault();
      onSearch({ query, category });
    }}>
      <CategorySelect value={category} onChange={setCategory} categories={categories}/>
      <input type="text" placeholder="Search for recipes..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search for recipes" />
      <button type="submit" className="search-submit" aria-label="Search">
        <img src={searchIcon} alt="" />
      </button>
    </form>
  );
}
