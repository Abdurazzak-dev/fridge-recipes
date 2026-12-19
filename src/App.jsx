
import { useState } from 'react'
import './App.css'
import RecipeCard from './components/recipes/RecipeCard';

const recipes = [
  { id: 1, title: 'Chicken Curry', image: 'https://www.themealdb.com/images/media/meals/tvttqv1504640475.jpg', category: 'Chicken' },
];

function App() {

  return (
    <>
      <div className="App">
        <h1>Recipe App</h1>
        <div className="recipe-list">
          {recipes.map(recipe => (
            <RecipeCard
              key={recipe.id}
              id={recipe.id}
              title={recipe.title}
              image={recipe.image}
              category={recipe.category}
              rating={4.5} // Example rating
              isFavorite={false} // Example favorite status
              onToggleFavorite={(id) => console.log(`Toggled favorite for recipe with id: ${id}`)}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default App
