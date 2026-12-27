export function toRecipe(meal, fallbackCategory) {
  return {
    id: meal.idMeal,
    title: meal.strMeal,
    category: meal.strCategory ?? fallbackCategory,
    image: meal.strMealThumb,
    rating: 3.5 + (Number(meal.idMeal) % 16) / 10,
  };
}