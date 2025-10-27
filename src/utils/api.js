const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const api = {
  // Search recipes by name
  searchByName: async (name) => {
    const response = await fetch(`${BASE_URL}/search.php?s=${name}`);
    const data = await response.json();
    return data.meals || [];
  },

  // Filter by ingredient
  filterByIngredient: async (ingredient) => {
    const response = await fetch(`${BASE_URL}/filter.php?i=${ingredient}`);
    const data = await response.json();
    return data.meals || [];
  },

  // Filter by category
  filterByCategory: async (category) => {
    const response = await fetch(`${BASE_URL}/filter.php?c=${category}`);
    const data = await response.json();
    return data.meals || [];
  },

  // Filter by area/cuisine
  filterByArea: async (area) => {
    const response = await fetch(`${BASE_URL}/filter.php?a=${area}`);
    const data = await response.json();
    return data.meals || [];
  },

  // Get recipe by ID
  getById: async (id) => {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  },

  // Get random recipe
  getRandom: async () => {
    const response = await fetch(`${BASE_URL}/random.php`);
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  },

  // Get multiple random recipes (simulated since API only gives 1)
  getMultipleRandom: async (count = 10) => {
    const promises = Array(count).fill(null).map(() => api.getRandom());
    const recipes = await Promise.all(promises);
    // Remove duplicates
    const uniqueRecipes = recipes.filter(
      (recipe, index, self) => index === self.findIndex((r) => r.idMeal === recipe.idMeal)
    );
    return uniqueRecipes;
  },

  // List all categories
  listCategories: async () => {
    const response = await fetch(`${BASE_URL}/categories.php`);
    const data = await response.json();
    return data.categories || [];
  },

  // List all areas
  listAreas: async () => {
    const response = await fetch(`${BASE_URL}/list.php?a=list`);
    const data = await response.json();
    return data.meals || [];
  },

  // List all ingredients
  listIngredients: async () => {
    const response = await fetch(`${BASE_URL}/list.php?i=list`);
    const data = await response.json();
    return data.meals || [];
  },

  // Get ingredient image URL
  getIngredientImage: (ingredientName) => {
    return `https://www.themealdb.com/images/ingredients/${ingredientName}.png`;
  },
};

export default api;
