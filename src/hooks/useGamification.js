import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { ACHIEVEMENTS, getChefLevel } from '../constants/achievements';
import { estimateCookingTime, getTimeRange } from '../utils/recipeHelpers';

export function useGamification() {
  const [userData, setUserData] = useLocalStorage('chef_progress', {
    xp: 0,
    cookedRecipes: [],
    viewedRecipes: [],
    collections: [],
    unlockedAchievements: [],
  });

  const [newAchievements, setNewAchievements] = useState([]);

  const checkAchievements = useCallback((updatedData) => {
    const newlyUnlocked = [];

    ACHIEVEMENTS.forEach(achievement => {
      // Skip if already unlocked
      if (updatedData.unlockedAchievements.includes(achievement.id)) {
        return;
      }

      let shouldUnlock = false;

      switch (achievement.type) {
        case 'total_cooked':
          shouldUnlock = updatedData.cookedRecipes.length >= achievement.requirement;
          break;

        case 'views':
          shouldUnlock = updatedData.viewedRecipes.length >= achievement.requirement;
          break;

        case 'collections':
          shouldUnlock = updatedData.collections.length >= achievement.requirement;
          break;

        case 'unique_cuisines': {
          const uniqueCuisines = new Set(
            updatedData.cookedRecipes.map(r => r.strArea).filter(Boolean)
          );
          shouldUnlock = uniqueCuisines.size >= achievement.requirement;
          break;
        }

        default:
          // Handle cuisine-specific achievements
          if (achievement.cuisine) {
            const count = updatedData.cookedRecipes.filter(
              r => r.strArea === achievement.cuisine
            ).length;
            shouldUnlock = count >= achievement.requirement;
          }
          // Handle multiple cuisines (Asian Master)
          else if (achievement.cuisines) {
            const count = updatedData.cookedRecipes.filter(
              r => achievement.cuisines.includes(r.strArea)
            ).length;
            shouldUnlock = count >= achievement.requirement;
          }
          // Handle category achievements
          else if (achievement.category) {
            const count = updatedData.cookedRecipes.filter(
              r => r.strCategory === achievement.category
            ).length;
            shouldUnlock = count >= achievement.requirement;
          }
          // Handle time-based achievements
          else if (achievement.timeRange) {
            const count = updatedData.cookedRecipes.filter(r => {
              if (!r.timeRange) return false;
              return r.timeRange === achievement.timeRange;
            }).length;
            shouldUnlock = count >= achievement.requirement;
          }
      }

      if (shouldUnlock) {
        newlyUnlocked.push(achievement);
      }
    });

    if (newlyUnlocked.length > 0) {
      const totalXpGained = newlyUnlocked.reduce((sum, a) => sum + a.xp, 0);

      setUserData(prev => ({
        ...prev,
        xp: prev.xp + totalXpGained,
        unlockedAchievements: [
          ...prev.unlockedAchievements,
          ...newlyUnlocked.map(a => a.id),
        ],
      }));

      setNewAchievements(newlyUnlocked);
    }
  }, [setUserData]);

  const markAsCooked = useCallback((recipe) => {
    setUserData(prev => {
      // Don't add duplicates
      if (prev.cookedRecipes.some(r => r.idMeal === recipe.idMeal)) {
        return prev;
      }

      // Calculate and add time range to recipe
      const cookingMinutes = estimateCookingTime(recipe.strInstructions);
      const timeRange = getTimeRange(cookingMinutes);

      const enrichedRecipe = {
        ...recipe,
        timeRange,
        cookingMinutes,
      };

      const updatedData = {
        ...prev,
        cookedRecipes: [...prev.cookedRecipes, enrichedRecipe],
      };

      // Check for achievements after updating
      setTimeout(() => checkAchievements(updatedData), 0);

      return updatedData;
    });
  }, [setUserData, checkAchievements]);

  const markAsViewed = useCallback((recipeId) => {
    setUserData(prev => {
      if (prev.viewedRecipes.includes(recipeId)) {
        return prev;
      }

      const updatedData = {
        ...prev,
        viewedRecipes: [...prev.viewedRecipes, recipeId],
      };

      setTimeout(() => checkAchievements(updatedData), 0);

      return updatedData;
    });
  }, [setUserData, checkAchievements]);

  const addCollection = useCallback((collection) => {
    setUserData(prev => {
      const updatedData = {
        ...prev,
        collections: [...prev.collections, collection],
      };

      setTimeout(() => checkAchievements(updatedData), 0);

      return updatedData;
    });
  }, [setUserData, checkAchievements]);

  const removeCollection = useCallback((collectionId) => {
    setUserData(prev => ({
      ...prev,
      collections: prev.collections.filter(c => c.id !== collectionId),
    }));
  }, [setUserData]);

  const clearNewAchievements = useCallback(() => {
    setNewAchievements([]);
  }, []);

  const chefLevel = getChefLevel(userData.xp);

  return {
    userData,
    chefLevel,
    newAchievements,
    markAsCooked,
    markAsViewed,
    addCollection,
    removeCollection,
    clearNewAchievements,
  };
}

export default useGamification;
