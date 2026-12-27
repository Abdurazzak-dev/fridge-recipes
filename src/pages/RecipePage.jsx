import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Button from "../components/ui/Button";
import "./RecipePage.css";

export default function RecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
  );

  const mealName = data?.meals?.[0]?.strMeal;

  useEffect(() => {
    if (mealName) {
      document.title = `${mealName} - Cookpal`;
    }
  }, [mealName]);

  if (loading) return <p className="recipe-message">Loading...</p>;
  if (error)
    return (
      <p className="recipe-message" role="alert">
        {error}
      </p>
    );

  const meal = data?.meals?.[0];
  if (!meal) return <p className="recipe-message">Recipe not found</p>;

  const ingredients = Array.from({ length: 20 }, (_, i) => ({
    name: meal[`strIngredient${i + 1}`],
    measure: meal[`strMeasure${i + 1}`],
  })).filter((item) => item.name?.trim());

  const steps = meal.strInstructions
    .split("\n")
    .map((step) => step.trim())
    .filter((step) => step !== "" && !/^(step )?\d+\.?$/i.test(step));

  return (
    <article className="recipe-page">
      <div className="recipe-back">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          ← Back
        </Button>
      </div>

      <div className="recipe-top">
        <img
          className="recipe-image"
          src={meal.strMealThumb}
          alt={meal.strMeal}
        />

        <div className="recipe-info">
          <span className="recipe-page-category">{meal.strCategory}</span>
          <h1 className="recipe-title">{meal.strMeal}</h1>

          {meal.strYoutube && (
            <a
              className="recipe-video-link"
              href={meal.strYoutube}
              target="_blank"
              rel="noreferrer"
            >
              ▶ Watch on YouTube
            </a>
          )}

          <h2 className="recipe-subtitle">Ingredients</h2>
          <ul className="recipe-ingredients">
            {ingredients.map((item) => (
              <li key={`${item.name}-${item.measure}`}>
                <span>{item.name}</span>
                <span className="recipe-measure">{item.measure}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="recipe-subtitle">Instructions</h2>
      <ol className="recipe-steps">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </article>
  );
}
