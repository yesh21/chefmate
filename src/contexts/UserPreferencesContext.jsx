import { createContext, useContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const UserPreferencesContext = createContext();

export function UserPreferencesProvider({ children }) {
  const [preferences, setPreferences] = useLocalStorage('user_preferences', {
    darkMode: false,
    pantryIngredients: [],
    dietaryRestrictions: [],
    favoriteCuisines: [],
  });

  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage('recently_viewed', []);

  const toggleDarkMode = () => {
    setPreferences(prev => ({
      ...prev,
      darkMode: !prev.darkMode,
    }));
  };

  const addToPantry = (ingredient) => {
    setPreferences(prev => ({
      ...prev,
      pantryIngredients: [...prev.pantryIngredients, ingredient],
    }));
  };

  const removeFromPantry = (ingredient) => {
    setPreferences(prev => ({
      ...prev,
      pantryIngredients: prev.pantryIngredients.filter(i => i !== ingredient),
    }));
  };

  const setPantry = (ingredients) => {
    setPreferences(prev => ({
      ...prev,
      pantryIngredients: ingredients,
    }));
  };

  const toggleDietaryRestriction = (restriction) => {
    setPreferences(prev => {
      const restrictions = prev.dietaryRestrictions.includes(restriction)
        ? prev.dietaryRestrictions.filter(r => r !== restriction)
        : [...prev.dietaryRestrictions, restriction];

      return {
        ...prev,
        dietaryRestrictions: restrictions,
      };
    });
  };

  const toggleFavorite = (recipe) => {
    setFavorites(prev => {
      const exists = prev.find(r => r.idMeal === recipe.idMeal);
      if (exists) {
        return prev.filter(r => r.idMeal !== recipe.idMeal);
      }
      return [...prev, recipe];
    });
  };

  const isFavorite = (recipeId) => {
    return favorites.some(r => r.idMeal === recipeId);
  };

  const addToRecentlyViewed = (recipe) => {
    setRecentlyViewed(prev => {
      // Remove if already exists
      const filtered = prev.filter(r => r.idMeal !== recipe.idMeal);
      // Add to beginning, keep only last 20
      return [recipe, ...filtered].slice(0, 20);
    });
  };

  const value = {
    preferences,
    favorites,
    recentlyViewed,
    toggleDarkMode,
    addToPantry,
    removeFromPantry,
    setPantry,
    toggleDietaryRestriction,
    toggleFavorite,
    isFavorite,
    addToRecentlyViewed,
  };

  return (
    <UserPreferencesContext.Provider value={value}>
      {children}
    </UserPreferencesContext.Provider>
  );
}

export function useUserPreferences() {
  const context = useContext(UserPreferencesContext);
  if (!context) {
    throw new Error('useUserPreferences must be used within UserPreferencesProvider');
  }
  return context;
}
