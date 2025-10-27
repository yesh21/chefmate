import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, ChefHat, Heart, DollarSign } from 'lucide-react';
import { useUserPreferences } from '../../contexts/UserPreferencesContext';
import {
  estimateCookingTime,
  calculateDifficulty,
  getDifficultyLabel,
  estimateCost,
  getCostBadge
} from '../../utils/recipeHelpers';

function RecipeCard({ recipe, index = 0 }) {
  const { toggleFavorite, isFavorite } = useUserPreferences();
  const favorite = isFavorite(recipe.idMeal);

  const cookingTime = estimateCookingTime(recipe.strInstructions);
  const difficulty = calculateDifficulty(recipe);
  const difficultyInfo = getDifficultyLabel(difficulty);
  const cost = estimateCost(recipe);
  const costInfo = getCostBadge(cost);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    toggleFavorite(recipe);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="card group relative"
    >
      <Link to={`/recipe/${recipe.idMeal}`}>
        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-gray-700">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />

          {/* Favorite Button */}
          <button
            onClick={handleFavoriteClick}
            className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg backdrop-blur-sm transition-transform hover:scale-110 active:scale-95 z-10"
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                favorite
                  ? 'fill-red-500 text-red-500'
                  : 'text-gray-600 dark:text-gray-300'
              }`}
            />
          </button>

          {/* Category Badge */}
          <div className="absolute top-3 left-3 bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            {recipe.strCategory}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title */}
          <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-100 line-clamp-2 group-hover:text-primary-500 transition-colors">
            {recipe.strMeal}
          </h3>

          {/* Cuisine */}
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            {recipe.strArea} Cuisine
          </p>

          {/* Meta Information */}
          <div className="flex flex-wrap gap-2 mb-3">
            {/* Cooking Time */}
            {cookingTime && (
              <div className="flex items-center space-x-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">
                <Clock className="w-3 h-3" />
                <span>{cookingTime} min</span>
              </div>
            )}

            {/* Difficulty */}
            <div className={`flex items-center space-x-1 text-xs ${difficultyInfo.bg} ${difficultyInfo.color} px-2 py-1 rounded`}>
              <ChefHat className="w-3 h-3" />
              <span>{difficultyInfo.text}</span>
            </div>

            {/* Cost */}
            <div className={`flex items-center space-x-1 text-xs ${costInfo.bg} ${costInfo.color} px-2 py-1 rounded`}>
              <DollarSign className="w-3 h-3" />
              <span>{costInfo.text}</span>
            </div>
          </div>

          {/* View Recipe Link */}
          <div className="text-primary-500 font-medium text-sm group-hover:underline">
            View Recipe →
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default RecipeCard;
