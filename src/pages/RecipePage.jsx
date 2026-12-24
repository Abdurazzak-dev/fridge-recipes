import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function RecipePage() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
  );

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p role="alert">{error}</p>;

  const meal = data?.meals?.[0];
  if (!meal) return <p>Recipe not found</p>;

  const ingredients = Array.from({ length: 20 }, (_, i) => ({
    name: meal[`strIngredient${i + 1}`],
    measure: meal[`strMeasure${i + 1}`],
  })).filter((item) => item.name?.trim());

  return (
    <article>
      <Link to="/">← Back</Link>
      <h1>{meal.strMeal}</h1>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <p>Category: {meal.strCategory}</p>
      <p>Instructions: {meal.strInstructions}</p>
      <h2>Ingredients</h2>
      <ul>
        {ingredients.map((item, index) => (
          <li key={index}>
            {item.name} - {item.measure}
          </li>
        ))}
      </ul>
    </article>
  );
}
