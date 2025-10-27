// Extract ingredients from recipe object
export function getIngredients(meal) {
  if (!meal) return [];

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim()) {
      ingredients.push({
        name: ingredient.trim(),
        measure: measure ? measure.trim() : '',
      });
    }
  }
  return ingredients;
}

// Calculate estimated cooking time based on instructions
export function estimateCookingTime(instructions) {
  if (!instructions) return null;

  const text = instructions.toLowerCase();

  // Look for explicit time mentions
  const hourMatch = text.match(/(\d+)\s*hour/);
  const minuteMatch = text.match(/(\d+)\s*minute/);

  let totalMinutes = 0;
  if (hourMatch) totalMinutes += parseInt(hourMatch[1]) * 60;
  if (minuteMatch) totalMinutes += parseInt(minuteMatch[1]);

  // If no explicit time found, estimate based on complexity
  if (totalMinutes === 0) {
    const steps = instructions.split('.').filter(s => s.trim().length > 20).length;
    totalMinutes = Math.max(20, steps * 10); // Rough estimate: 10 min per step
  }

  return totalMinutes;
}

// Get time range category
export function getTimeRange(minutes) {
  if (!minutes) return 'medium';
  if (minutes < 20) return 'quick';
  if (minutes <= 45) return 'medium';
  return 'long';
}

// Calculate difficulty score (1-5)
export function calculateDifficulty(meal) {
  if (!meal) return 3;

  let difficulty = 1;

  // Factor 1: Number of ingredients
  const ingredients = getIngredients(meal);
  if (ingredients.length > 15) difficulty += 2;
  else if (ingredients.length > 10) difficulty += 1;

  // Factor 2: Instruction complexity
  const instructions = meal.strInstructions || '';
  const steps = instructions.split('.').filter(s => s.trim().length > 20).length;
  if (steps > 10) difficulty += 2;
  else if (steps > 5) difficulty += 1;

  // Factor 3: Cooking techniques mentioned
  const techniques = ['deglaze', 'braise', 'poach', 'sous vide', 'flambé', 'tempering'];
  const hasTechniques = techniques.some(tech => instructions.toLowerCase().includes(tech));
  if (hasTechniques) difficulty += 1;

  return Math.min(5, difficulty);
}

// Get difficulty label
export function getDifficultyLabel(difficulty) {
  const labels = {
    1: { text: 'Very Easy', color: 'text-green-600', bg: 'bg-green-100' },
    2: { text: 'Easy', color: 'text-green-500', bg: 'bg-green-50' },
    3: { text: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    4: { text: 'Hard', color: 'text-orange-600', bg: 'bg-orange-100' },
    5: { text: 'Very Hard', color: 'text-red-600', bg: 'bg-red-100' },
  };
  return labels[difficulty] || labels[3];
}

// Check if recipe matches dietary restrictions
export function matchesDietary(meal, dietary) {
  if (!meal || !dietary) return true;

  const instructions = (meal.strInstructions || '').toLowerCase();
  const category = (meal.strCategory || '').toLowerCase();
  const ingredients = getIngredients(meal).map(i => i.name.toLowerCase()).join(' ');

  const fullText = `${instructions} ${category} ${ingredients}`;

  switch (dietary) {
    case 'vegetarian':
      return category.includes('vegetarian') ||
             (!fullText.includes('meat') && !fullText.includes('chicken') &&
              !fullText.includes('beef') && !fullText.includes('pork') &&
              !fullText.includes('fish') && !fullText.includes('seafood'));

    case 'vegan':
      return category.includes('vegan') ||
             (!fullText.includes('meat') && !fullText.includes('chicken') &&
              !fullText.includes('egg') && !fullText.includes('milk') &&
              !fullText.includes('cheese') && !fullText.includes('butter') &&
              !fullText.includes('cream'));

    case 'gluten-free':
      return !fullText.includes('flour') && !fullText.includes('bread') &&
             !fullText.includes('pasta') && !fullText.includes('wheat');

    default:
      return true;
  }
}

// Format ingredients for shopping list
export function formatShoppingList(recipes) {
  const ingredientMap = new Map();

  recipes.forEach(recipe => {
    const ingredients = getIngredients(recipe);
    ingredients.forEach(({ name, measure }) => {
      if (ingredientMap.has(name)) {
        const existing = ingredientMap.get(name);
        existing.measures.push(measure);
        existing.count++;
      } else {
        ingredientMap.set(name, {
          name,
          measures: [measure],
          count: 1,
        });
      }
    });
  });

  return Array.from(ingredientMap.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

// Extract YouTube video ID from URL
export function getYouTubeId(url) {
  if (!url) return null;

  const match = url.match(/[?&]v=([^&]+)/);
  return match ? match[1] : null;
}

// Count missing ingredients
export function countMissingIngredients(meal, pantryIngredients = []) {
  const recipeIngredients = getIngredients(meal);
  const pantrySet = new Set(pantryIngredients.map(i => i.toLowerCase()));

  const missing = recipeIngredients.filter(
    ({ name }) => !pantrySet.has(name.toLowerCase())
  );

  return {
    total: recipeIngredients.length,
    missing: missing.length,
    available: recipeIngredients.length - missing.length,
    missingList: missing,
  };
}

// Estimate cost (low/medium/high)
export function estimateCost(meal) {
  const ingredients = getIngredients(meal);
  const expensiveIngredients = [
    'beef', 'steak', 'lamb', 'veal', 'seafood', 'lobster', 'crab',
    'shrimp', 'salmon', 'saffron', 'truffle', 'caviar'
  ];

  const hasExpensive = ingredients.some(({ name }) =>
    expensiveIngredients.some(exp => name.toLowerCase().includes(exp))
  );

  if (hasExpensive || ingredients.length > 15) return 'high';
  if (ingredients.length > 8) return 'medium';
  return 'low';
}

// Get cost badge
export function getCostBadge(cost) {
  const badges = {
    low: { text: '$', color: 'text-green-600', bg: 'bg-green-100' },
    medium: { text: '$$', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    high: { text: '$$$', color: 'text-red-600', bg: 'bg-red-100' },
  };
  return badges[cost] || badges.medium;
}
