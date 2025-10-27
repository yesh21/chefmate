import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X, Sparkles } from 'lucide-react';
import { useRecipeSearch } from '../hooks/useRecipeSearch';
import RecipeGrid from '../components/recipes/RecipeGrid';
import { LoadingSpinner, RecipeGridSkeleton, EmptyState } from '../components/shared/LoadingStates';
import { CATEGORIES, CUISINES } from '../constants/cuisines';

function ExplorePage() {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('name'); // 'name', 'ingredient'
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const {
    recipes,
    loading,
    error,
    searchByName,
    filterByIngredient,
    filterByCategory,
    filterByArea,
    getRandomRecipes,
  } = useRecipeSearch();

  // Handle URL parameters
  useEffect(() => {
    const mood = searchParams.get('mood');
    const time = searchParams.get('time');
    const random = searchParams.get('random');
    const category = searchParams.get('category');

    if (random === 'true') {
      getRandomRecipes(12);
    } else if (category) {
      setSelectedCategory(category);
      filterByCategory(category);
    } else if (mood) {
      // Get random recipes for mood-based discovery
      getRandomRecipes(12);
    } else {
      // Load some random recipes on initial load
      getRandomRecipes(12);
    }
  }, [searchParams]);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    if (searchType === 'name') {
      searchByName(searchTerm);
    } else {
      filterByIngredient(searchTerm);
    }
  };

  // Handle category filter
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSelectedCuisine('');
    if (category) {
      filterByCategory(category);
    } else {
      getRandomRecipes(12);
    }
  };

  // Handle cuisine filter
  const handleCuisineChange = (cuisine) => {
    setSelectedCuisine(cuisine);
    setSelectedCategory('');
    if (cuisine) {
      filterByArea(cuisine);
    } else {
      getRandomRecipes(12);
    }
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedCuisine('');
    getRandomRecipes(12);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-display font-bold mb-4 text-gradient">
          Explore Recipes
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Search by name, ingredient, or browse by category
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder={searchType === 'name' ? 'Search by recipe name...' : 'Search by ingredient...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pr-12"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Search Type Toggle */}
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setSearchType('name')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                searchType === 'name'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              By Name
            </button>
            <button
              type="button"
              onClick={() => setSearchType('ingredient')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                searchType === 'ingredient'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              By Ingredient
            </button>
          </div>
        </form>
      </div>

      {/* Filter Toggle & Random Button */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          <Filter className="w-5 h-5" />
          <span>Filters</span>
          {(selectedCategory || selectedCuisine) && (
            <span className="bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {(selectedCategory ? 1 : 0) + (selectedCuisine ? 1 : 0)}
            </span>
          )}
        </button>

        <button
          onClick={() => getRandomRecipes(12)}
          className="flex items-center space-x-2 btn-accent"
        >
          <Sparkles className="w-5 h-5" />
          <span>Surprise Me!</span>
        </button>
      </div>

      {/* Active Filters */}
      {(selectedCategory || selectedCuisine) && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm text-gray-600 dark:text-gray-400">Active filters:</span>
          {selectedCategory && (
            <div className="flex items-center space-x-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full">
              <span className="text-sm">{selectedCategory}</span>
              <button onClick={() => handleCategoryChange('')} className="hover:bg-primary-200 dark:hover:bg-primary-800 rounded-full p-0.5">
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
          {selectedCuisine && (
            <div className="flex items-center space-x-2 bg-secondary-100 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-300 px-3 py-1 rounded-full">
              <span className="text-sm">{selectedCuisine}</span>
              <button onClick={() => handleCuisineChange('')} className="hover:bg-secondary-200 dark:hover:bg-secondary-800 rounded-full p-0.5">
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
          <button onClick={clearFilters} className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">
            Clear all
          </button>
        </div>
      )}

      {/* Filters Panel */}
      {showFilters && (
        <div className="card p-6 space-y-6">
          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-3 text-gray-800 dark:text-gray-200">Categories</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category.name}
                  onClick={() => handleCategoryChange(category.name)}
                  className={`p-3 rounded-lg text-center transition-all ${
                    selectedCategory === category.name
                      ? 'bg-primary-500 text-white scale-105'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <div className="text-2xl mb-1">{category.icon}</div>
                  <div className="text-xs font-medium">{category.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Cuisines */}
          <div>
            <h3 className="text-lg font-bold mb-3 text-gray-800 dark:text-gray-200">Cuisines</h3>
            <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-2">
              {CUISINES.slice(0, 18).map((cuisine) => (
                <button
                  key={cuisine.name}
                  onClick={() => handleCuisineChange(cuisine.name)}
                  className={`p-2 rounded-lg text-center transition-all ${
                    selectedCuisine === cuisine.name
                      ? 'bg-secondary-500 text-white scale-105'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <div className="text-xl mb-1">{cuisine.flag}</div>
                  <div className="text-xs font-medium">{cuisine.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && <RecipeGridSkeleton count={12} />}

      {/* Error State */}
      {error && (
        <div className="text-center py-12">
          <p className="text-red-600 dark:text-red-400 mb-4">
            Oops! Something went wrong: {error}
          </p>
          <button onClick={() => getRandomRecipes(12)} className="btn-primary">
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && recipes.length === 0 && searchTerm && (
        <EmptyState
          title="No recipes found"
          description={`We couldn't find any recipes matching "${searchTerm}". Try a different search term!`}
          icon={Search}
          action={
            <button onClick={clearFilters} className="btn-primary">
              Browse All Recipes
            </button>
          }
        />
      )}

      {/* Recipe Grid */}
      {!loading && !error && recipes.length > 0 && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
              {recipes.length} Recipe{recipes.length !== 1 ? 's' : ''} Found
            </h2>
          </div>
          <RecipeGrid recipes={recipes} />
        </div>
      )}
    </div>
  );
}

export default ExplorePage;
