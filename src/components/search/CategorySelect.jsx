import './CategorySelect.css';

function CategorySelect({value, onChange, categories}){
  return (
      <div className='category-select'>
        <select value={value} aria-label='Category' onChange={(e) => onChange(e.target.value)}>
          {categories.map((category) => (
            <option key={category} value={category} >{category}</option>
          ))}
        </select>
      </div>
  );
}

export default CategorySelect;