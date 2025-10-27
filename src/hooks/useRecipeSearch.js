import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

export function useRecipeSearch() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchByName = useCallback(async (name) => {
    if (!name) {
      setRecipes([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await api.searchByName(name);
      setRecipes(results);
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const filterByIngredient = useCallback(async (ingredient) => {
    if (!ingredient) {
      setRecipes([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await api.filterByIngredient(ingredient);
      // Get full details for each recipe
      const detailedRecipes = await Promise.all(
        results.slice(0, 12).map(r => api.getById(r.idMeal))
      );
      setRecipes(detailedRecipes.filter(Boolean));
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const filterByCategory = useCallback(async (category) => {
    if (!category) {
      setRecipes([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await api.filterByCategory(category);
      // Get full details for each recipe
      const detailedRecipes = await Promise.all(
        results.slice(0, 12).map(r => api.getById(r.idMeal))
      );
      setRecipes(detailedRecipes.filter(Boolean));
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const filterByArea = useCallback(async (area) => {
    if (!area) {
      setRecipes([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await api.filterByArea(area);
      // Get full details for each recipe
      const detailedRecipes = await Promise.all(
        results.slice(0, 12).map(r => api.getById(r.idMeal))
      );
      setRecipes(detailedRecipes.filter(Boolean));
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const getRandomRecipes = useCallback(async (count = 10) => {
    setLoading(true);
    setError(null);

    try {
      const results = await api.getMultipleRandom(count);
      setRecipes(results);
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearRecipes = useCallback(() => {
    setRecipes([]);
    setError(null);
  }, []);

  return {
    recipes,
    loading,
    error,
    searchByName,
    filterByIngredient,
    filterByCategory,
    filterByArea,
    getRandomRecipes,
    clearRecipes,
  };
}

export default useRecipeSearch;
