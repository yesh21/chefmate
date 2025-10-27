import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const RecipeCollectionContext = createContext();

export function RecipeCollectionProvider({ children }) {
  const [collections, setCollections] = useLocalStorage('recipe_collections', []);

  const createCollection = (name, description = '') => {
    const newCollection = {
      id: Date.now().toString(),
      name,
      description,
      recipes: [],
      createdAt: new Date().toISOString(),
    };

    setCollections(prev => [...prev, newCollection]);
    return newCollection;
  };

  const deleteCollection = (collectionId) => {
    setCollections(prev => prev.filter(c => c.id !== collectionId));
  };

  const updateCollection = (collectionId, updates) => {
    setCollections(prev =>
      prev.map(c =>
        c.id === collectionId
          ? { ...c, ...updates }
          : c
      )
    );
  };

  const addRecipeToCollection = (collectionId, recipe) => {
    setCollections(prev =>
      prev.map(c => {
        if (c.id === collectionId) {
          // Check if recipe already exists
          if (c.recipes.some(r => r.idMeal === recipe.idMeal)) {
            return c;
          }
          return {
            ...c,
            recipes: [...c.recipes, recipe],
          };
        }
        return c;
      })
    );
  };

  const removeRecipeFromCollection = (collectionId, recipeId) => {
    setCollections(prev =>
      prev.map(c => {
        if (c.id === collectionId) {
          return {
            ...c,
            recipes: c.recipes.filter(r => r.idMeal !== recipeId),
          };
        }
        return c;
      })
    );
  };

  const isRecipeInCollection = (collectionId, recipeId) => {
    const collection = collections.find(c => c.id === collectionId);
    return collection?.recipes.some(r => r.idMeal === recipeId) || false;
  };

  const getCollectionsForRecipe = (recipeId) => {
    return collections.filter(c =>
      c.recipes.some(r => r.idMeal === recipeId)
    );
  };

  const value = {
    collections,
    createCollection,
    deleteCollection,
    updateCollection,
    addRecipeToCollection,
    removeRecipeFromCollection,
    isRecipeInCollection,
    getCollectionsForRecipe,
  };

  return (
    <RecipeCollectionContext.Provider value={value}>
      {children}
    </RecipeCollectionContext.Provider>
  );
}

export function useRecipeCollection() {
  const context = useContext(RecipeCollectionContext);
  if (!context) {
    throw new Error('useRecipeCollection must be used within RecipeCollectionProvider');
  }
  return context;
}
