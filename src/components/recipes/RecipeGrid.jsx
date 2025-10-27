import RecipeCard from './RecipeCard';

function RecipeGrid({ recipes }) {
  if (!recipes || recipes.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe, index) => (
        <RecipeCard key={recipe.idMeal} recipe={recipe} index={index} />
      ))}
    </div>
  );
}

export default RecipeGrid;
