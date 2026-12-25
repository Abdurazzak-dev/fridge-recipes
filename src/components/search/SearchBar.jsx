import './SearchBar.css';
import { useState } from 'react';
import searchIcon from '../../assets/li_search.png';
import CategorySelect from './CategorySelect';

export default function SearchBar({ onSearch }) {

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All categories');

  return (
    <form className="search-form" onSubmit={(e) => {
      e.preventDefault();
      onSearch({ query, category });
    }}>
      <CategorySelect value={category} onChange={setCategory} />
      <input type="text" placeholder="Search for recipes..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search for recipes" />
      <button type="submit" className="search-submit" aria-label="Search">
        <img src={searchIcon} alt="" />
      </button>
    </form>
  );
}
