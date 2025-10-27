import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  Clock,
  ChefHat,
  DollarSign,
  Users,
  Share2,
  BookMarked,
  CheckCircle2,
  Circle,
  PlayCircle,
  Utensils,
} from 'lucide-react';
import api from '../utils/api';
import { useUserPreferences } from '../contexts/UserPreferencesContext';
import { useRecipeCollection } from '../contexts/RecipeCollectionContext';
import { useGamification } from '../hooks/useGamification';
import {
  getIngredients,
  estimateCookingTime,
  calculateDifficulty,
  getDifficultyLabel,
  estimateCost,
  getCostBadge,
  getYouTubeId,
} from '../utils/recipeHelpers';
import { LoadingSpinner } from '../components/shared/LoadingStates';

function RecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [checkedIngredients, setCheckedIngredients] = useState(new Set());
  const [showCollections, setShowCollections] = useState(false);

  const { toggleFavorite, isFavorite, addToRecentlyViewed } = useUserPreferences();
  const { collections, addRecipeToCollection } = useRecipeCollection();
  const { markAsCooked, markAsViewed } = useGamification();

  const favorite = recipe ? isFavorite(recipe.idMeal) : false;

  useEffect(() => {
    loadRecipe();
  }, [id]);

  const loadRecipe = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await api.getById(id);
      if (data) {
        setRecipe(data);
        addToRecentlyViewed(data);
        markAsViewed(id);
      } else {
        setError('Recipe not found');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleIngredient = (index) => {
    const newChecked = new Set(checkedIngredients);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedIngredients(newChecked);
  };

  const handleMarkAsCooked = () => {
    if (recipe) {
      markAsCooked(recipe);
      alert('🎉 Congratulations! Recipe marked as cooked. Check your profile for XP and achievements!');
    }
  };

  const handleAddToCollection = (collectionId) => {
    if (recipe) {
      addRecipeToCollection(collectionId, recipe);
      setShowCollections(false);
      alert('✅ Recipe added to collection!');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-red-600 dark:text-red-400 mb-4">
          {error || 'Recipe not found'}
        </h1>
        <button onClick={() => navigate('/explore')} className="btn-primary">
          Back to Explore
        </button>
      </div>
    );
  }

  const ingredients = getIngredients(recipe);
  const cookingTime = estimateCookingTime(recipe.strInstructions);
  const difficulty = calculateDifficulty(recipe);
  const difficultyInfo = getDifficultyLabel(difficulty);
  const cost = estimateCost(recipe);
  const costInfo = getCostBadge(cost);
  const youtubeId = getYouTubeId(recipe.strYouTube);
  const instructions = recipe.strInstructions
    ?.split('.')
    .filter((step) => step.trim().length > 20)
    .map((step) => step.trim() + '.');

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Image and Video */}
        <div className="space-y-4">
          {/* Main Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-auto"
            />
            <div className="absolute top-4 right-4 bg-primary-500 text-white px-4 py-2 rounded-full font-medium">
              {recipe.strCategory}
            </div>
          </motion.div>

          {/* YouTube Video */}
          {youtubeId && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative rounded-xl overflow-hidden shadow-lg"
              style={{ paddingBottom: '56.25%' }}
            >
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${youtubeId}`}
                title="Recipe Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => toggleFavorite(recipe)}
              className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                favorite
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <Heart className={favorite ? 'fill-current' : ''} />
              <span>{favorite ? 'Favorited' : 'Favorite'}</span>
            </button>

            <button
              onClick={handleMarkAsCooked}
              className="flex items-center justify-center space-x-2 btn-accent"
            >
              <CheckCircle2 />
              <span>I Cooked This!</span>
            </button>

            <button
              onClick={() => setShowCollections(!showCollections)}
              className="flex items-center justify-center space-x-2 bg-secondary-500 hover:bg-secondary-600 text-white px-6 py-3 rounded-lg font-medium transition-all"
            >
              <BookMarked />
              <span>Save to Collection</span>
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard!');
              }}
              className="flex items-center justify-center space-x-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 px-6 py-3 rounded-lg font-medium transition-all"
            >
              <Share2 />
              <span>Share</span>
            </button>
          </div>

          {/* Collections Dropdown */}
          {showCollections && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-4"
            >
              <h3 className="font-bold mb-3 text-gray-800 dark:text-gray-200">
                Add to Collection
              </h3>
              {collections.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    No collections yet
                  </p>
                  <Link to="/collections" className="btn-primary text-sm">
                    Create Collection
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  {collections.map((collection) => (
                    <button
                      key={collection.id}
                      onClick={() => handleAddToCollection(collection.id)}
                      className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      {collection.name}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Right Column - Recipe Info */}
        <div className="space-y-6">
          {/* Title and Meta */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-display font-bold mb-4 text-gray-900 dark:text-gray-100">
              {recipe.strMeal}
            </h1>

            <div className="flex items-center space-x-2 text-lg text-gray-600 dark:text-gray-400 mb-6">
              <span className="text-2xl">{recipe.strArea === 'American' ? '🇺🇸' : '🌍'}</span>
              <span>{recipe.strArea} Cuisine</span>
            </div>

            {/* Meta Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {cookingTime && (
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg text-center">
                  <Clock className="w-6 h-6 mx-auto mb-1 text-blue-600 dark:text-blue-400" />
                  <div className="text-sm font-medium text-blue-900 dark:text-blue-300">
                    {cookingTime} min
                  </div>
                </div>
              )}

              <div className={`${difficultyInfo.bg} p-3 rounded-lg text-center`}>
                <ChefHat className={`w-6 h-6 mx-auto mb-1 ${difficultyInfo.color}`} />
                <div className={`text-sm font-medium ${difficultyInfo.color}`}>
                  {difficultyInfo.text}
                </div>
              </div>

              <div className={`${costInfo.bg} p-3 rounded-lg text-center`}>
                <DollarSign className={`w-6 h-6 mx-auto mb-1 ${costInfo.color}`} />
                <div className={`text-sm font-medium ${costInfo.color}`}>
                  {costInfo.text}
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg text-center">
                <Users className="w-6 h-6 mx-auto mb-1 text-purple-600 dark:text-purple-400" />
                <div className="text-sm font-medium text-purple-900 dark:text-purple-300">
                  4 servings
                </div>
              </div>
            </div>
          </motion.div>

          {/* Ingredients */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Ingredients
              </h2>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {checkedIngredients.size} / {ingredients.length} checked
              </span>
            </div>

            <div className="space-y-2">
              {ingredients.map((ingredient, index) => (
                <button
                  key={index}
                  onClick={() => toggleIngredient(index)}
                  className="w-full flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
                >
                  {checkedIngredients.has(index) ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <span
                      className={`font-medium ${
                        checkedIngredients.has(index)
                          ? 'line-through text-gray-400'
                          : 'text-gray-900 dark:text-gray-100'
                      }`}
                    >
                      {ingredient.name}
                    </span>
                    {ingredient.measure && (
                      <span className="text-gray-600 dark:text-gray-400 ml-2">
                        - {ingredient.measure}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-6"
          >
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100 flex items-center">
              <Utensils className="w-6 h-6 mr-2" />
              Instructions
            </h2>

            <div className="space-y-4">
              {instructions && instructions.length > 0 ? (
                instructions.map((step, index) => (
                  <div key={index} className="flex space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <p className="flex-1 text-gray-700 dark:text-gray-300 leading-relaxed pt-1">
                      {step}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {recipe.strInstructions}
                </p>
              )}
            </div>
          </motion.div>

          {/* Tags */}
          {recipe.strTags && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              {recipe.strTags.split(',').map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                >
                  #{tag.trim()}
                </span>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeDetailPage;
