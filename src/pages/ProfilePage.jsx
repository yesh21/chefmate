import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, ChefHat, BookMarked, Eye, Clock, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useGamification } from '../hooks/useGamification';
import { useUserPreferences } from '../contexts/UserPreferencesContext';
import { useRecipeCollection } from '../contexts/RecipeCollectionContext';
import { ACHIEVEMENTS } from '../constants/achievements';

function ProfilePage() {
  const { userData, chefLevel, newAchievements, clearNewAchievements } = useGamification();
  const { recentlyViewed } = useUserPreferences();
  const { collections } = useRecipeCollection();
  const [activeTab, setActiveTab] = useState('overview');

  // Get unlocked achievements
  const unlockedAchievements = ACHIEVEMENTS.filter((achievement) =>
    userData.unlockedAchievements.includes(achievement.id)
  );

  const lockedAchievements = ACHIEVEMENTS.filter(
    (achievement) => !userData.unlockedAchievements.includes(achievement.id)
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-2 text-gradient">
          Your Chef Profile
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track your cooking journey and achievements
        </p>
      </div>

      {/* Chef Level Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-8"
      >
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Avatar/Icon */}
          <div className="flex-shrink-0">
            <div className={`text-8xl ${chefLevel.color}`}>{chefLevel.icon}</div>
          </div>

          {/* Level Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {chefLevel.name}
              </h2>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${chefLevel.color} bg-opacity-20`}>
                Level {chefLevel.level}
              </span>
            </div>

            {/* XP Progress */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                <span>{userData.xp} XP</span>
                <span>
                  {chefLevel.nextLevel
                    ? `${chefLevel.xpToNext} XP to next level`
                    : 'Max Level Achieved! 🎉'}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${chefLevel.progress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="bg-gradient-to-r from-primary-500 to-accent-500 h-4 rounded-full"
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {userData.cookedRecipes.length}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Recipes Cooked</div>
              </div>
              <div className="p-3 bg-accent-50 dark:bg-accent-900/20 rounded-lg">
                <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                  {userData.unlockedAchievements.length}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Achievements</div>
              </div>
              <div className="p-3 bg-secondary-50 dark:bg-secondary-900/20 rounded-lg">
                <div className="text-2xl font-bold text-secondary-600 dark:text-secondary-400">
                  {userData.viewedRecipes.length}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Recipes Viewed</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex space-x-1 sm:space-x-2 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-3 sm:px-6 py-3 font-medium transition-colors whitespace-nowrap ${
            activeTab === 'overview'
              ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 inline mr-1 sm:mr-2" />
          <span className="text-sm sm:text-base">Overview</span>
        </button>
        <button
          onClick={() => setActiveTab('achievements')}
          className={`px-3 sm:px-6 py-3 font-medium transition-colors whitespace-nowrap ${
            activeTab === 'achievements'
              ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          <Trophy className="w-4 h-4 sm:w-5 sm:h-5 inline mr-1 sm:mr-2" />
          <span className="text-sm sm:text-base">Achievements</span>
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-3 sm:px-6 py-3 font-medium transition-colors whitespace-nowrap ${
            activeTab === 'history'
              ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          <Clock className="w-4 h-4 sm:w-5 sm:h-5 inline mr-1 sm:mr-2" />
          <span className="text-sm sm:text-base">History</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Recently Cooked */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
                <ChefHat className="w-6 h-6 mr-2 text-primary-500" />
                Recently Cooked
              </h3>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {userData.cookedRecipes.length} total
              </span>
            </div>

            {userData.cookedRecipes.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  No recipes cooked yet. Start cooking to earn XP!
                </p>
                <Link to="/explore" className="btn-primary inline-block">
                  Explore Recipes
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {userData.cookedRecipes.slice(-8).reverse().map((recipe) => (
                  <Link key={recipe.idMeal} to={`/recipe/${recipe.idMeal}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="relative rounded-lg overflow-hidden shadow-md"
                    >
                      <img
                        src={recipe.strMealThumb}
                        alt={recipe.strMeal}
                        className="w-full h-32 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                        <p className="text-white text-sm font-medium p-2 line-clamp-2">
                          {recipe.strMeal}
                        </p>
                      </div>
                      <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full">
                        <ChefHat className="w-4 h-4" />
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            )}
          </motion.div>

          {/* Collections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
                <BookMarked className="w-6 h-6 mr-2 text-secondary-500" />
                My Collections
              </h3>
              <Link
                to="/collections"
                className="text-primary-500 hover:text-primary-600 font-medium text-sm"
              >
                View All →
              </Link>
            </div>

            {collections.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  No collections created yet
                </p>
                <Link to="/collections" className="btn-primary inline-block">
                  Create Collection
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {collections.slice(0, 3).map((collection) => (
                  <Link key={collection.id} to="/collections">
                    <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                      <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-1">
                        {collection.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {collection.recipes.length} recipe{collection.recipes.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="space-y-6">
          {/* Unlocked Achievements */}
          {unlockedAchievements.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                <Trophy className="w-6 h-6 mr-2 text-yellow-500" />
                Unlocked ({unlockedAchievements.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {unlockedAchievements.map((achievement) => (
                  <motion.div
                    key={achievement.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg border-2 border-yellow-200 dark:border-yellow-800"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="text-3xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-1">
                          {achievement.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {achievement.description}
                        </p>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-medium bg-yellow-500 text-white px-2 py-1 rounded">
                            +{achievement.xp} XP
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Locked Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card p-6"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
              <Star className="w-6 h-6 mr-2 text-gray-400" />
              Locked ({lockedAchievements.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lockedAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg opacity-60"
                >
                  <div className="flex items-start space-x-3">
                    <div className="text-3xl grayscale">{achievement.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-700 dark:text-gray-300 mb-1">
                        {achievement.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {achievement.description}
                      </p>
                      <div className="text-xs text-gray-500">
                        Reward: {achievement.xp} XP
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {activeTab === 'history' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
            <Eye className="w-6 h-6 mr-2 text-blue-500" />
            Recently Viewed
          </h3>

          {recentlyViewed.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                No recipes viewed yet
              </p>
              <Link to="/explore" className="btn-primary inline-block">
                Start Exploring
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {recentlyViewed.map((recipe) => (
                <Link key={recipe.idMeal} to={`/recipe/${recipe.idMeal}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative rounded-lg overflow-hidden shadow-md"
                  >
                    <img
                      src={recipe.strMealThumb}
                      alt={recipe.strMeal}
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                      <p className="text-white text-xs font-medium p-2 line-clamp-2">
                        {recipe.strMeal}
                      </p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

export default ProfilePage;
